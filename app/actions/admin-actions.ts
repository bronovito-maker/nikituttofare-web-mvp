'use server'

import { createAdminClient } from '@/lib/supabase-server'
import { requireAdminSession } from '@/lib/require-admin'
import { revalidatePath } from 'next/cache'
import { RegisterTechnicianSchema, TechnicianStatusSchema, DeleteTechnicianSchema } from '@/lib/schemas'
import { ZodError } from 'zod'
import { randomBytes } from 'crypto'

// Helper per normalizzare il telefono (rimuove spazi, assicura +39)
function normalizePhone(phone: string): string {
  // Rimuovi tutto ciò che non è digit o +
  let clean = phone.replaceAll(/[^0-9+]/g, '')

  // Se inizia con 39 (senza +), aggiungi +
  if (clean.startsWith('39') && !clean.startsWith('+')) {
    clean = '+' + clean
  }

  // Se non inizia con +39, aggiungi +39 (assumendo numero IT)
  if (!clean.startsWith('+39')) {
    // Se inizia con +, ma non 39, è estero? Per ora forziamo IT se manca
    if (clean.startsWith('+')) {
      // Lasciamo così com'è se è un altro prefisso
    } else {
      clean = '+39' + clean
    }
  }

  return clean
}

// --- GESTIONE TECNICI ---

export async function registerTechnician(formData: FormData) {
  try {
    const rawData = {
      fullName: formData.get('fullName'),
      phone: formData.get('phone'),
      pin: formData.get('pin')
    }

    // Validate with Zod
    const { fullName, phone, pin } = RegisterTechnicianSchema.parse(rawData);

    await requireAdminSession()
    const supabaseAdmin = createAdminClient()

    // Normalizza telefono per coerenza DB
    const formattedPhone = normalizePhone(phone)

    // 1. Create Auth User (Shadow Account)
    const emailPhone = formattedPhone.replaceAll(/\D/g, '') // Solo cifre per email
    const email = `tecnico-${emailPhone}@nikituttofare.it`

    // Generate cryptographically secure random password (16 chars alphanumeric)
    const password = randomBytes(12).toString('base64').slice(0, 16).replace(/[+/=]/g, '')

    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName, phone: formattedPhone } // PIN removed for security
    })

    if (authError) {
      console.error('Error creating auth user:', authError)
      return { error: `Errore creazione utente: ${authError.message}` }
    }

    if (!authUser.user) {
      return { error: 'Errore imprevisto: utente non creato' }
    }

    // 2. Insert Profile (use insert instead of upsert for new users)
    // Note: Type cast needed because Supabase types don't allow manual id in insert
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .insert({
        id: authUser.user.id,
        email: email,
        full_name: fullName,
        phone: formattedPhone, // Save normalized phone
        pin: Number.parseInt(pin),    // Save PIN to new column (User defined as number)
        role: 'technician',
        user_type: 'private',
        is_active: true,
        status: 'active'
      } as any)

    if (profileError) {
      console.error('Error creating profile:', profileError)
      return { error: `Errore creazione profilo: ${profileError.message}` }
    }

    revalidatePath('/admin/technicians')
    // Return generated password so admin can communicate it to technician
    return { success: true, password, email }
  } catch (error) {
    if (error instanceof ZodError) return { error: error.issues[0].message }
    console.error(error)
    return { error: 'Errore durante la registrazione' }
  }
}


// --- GESTIONE TICKETS ---

// Replaces Close Ticket with Force Close Ticket functionality or adds alias
export async function forceCloseTicket(ticketId: string): Promise<void> {
  await requireAdminSession()
  const supabaseAdmin = createAdminClient()

  const { error } = await supabaseAdmin
    .from('tickets')
    .update({
      status: 'resolved',
      completed_at: new Date().toISOString()
    })
    .eq('id', ticketId)

  if (error) {
    console.error('Error force closing ticket:', error)
    throw new Error(error.message)
  }

  // Revalidate both admin feed and user dashboard
  revalidatePath('/admin')
  revalidatePath('/dashboard')
}


// --- GESTIONE AZIONI TECNICO ---

export async function toggleTechnicianStatus(technicianIdIn: string, isActiveIn: boolean) {
  try {
    const { technicianId, isActive } = TechnicianStatusSchema.parse({ technicianId: technicianIdIn, isActive: isActiveIn });

    await requireAdminSession()
    const supabaseAdmin = createAdminClient()

    const { error } = await supabaseAdmin
      .from('profiles')
      .update({ is_active: isActive })
      .eq('id', technicianId)

    if (error) {
      console.error('Error toggling technician status:', error)
      return { success: false, message: `Errore: ${error.message}` }
    }

    revalidatePath('/admin/technicians')
    return { success: true, message: `Stato tecnico aggiornato: ${isActive ? 'Attivo' : 'Disattivato'}` }
  } catch (error) {
    if (error instanceof ZodError) return { success: false, message: error.issues[0].message }
    console.error(error)
    return { success: false, message: 'Errore generico' }
  }
}

export async function deleteTechnician(technicianIdIn: string) {
  try {
    const { technicianId } = DeleteTechnicianSchema.parse({ technicianId: technicianIdIn });

    await requireAdminSession()
    const supabaseAdmin = createAdminClient()

    // 1. Security Check: Check for associated tickets
    const { data: tickets, error: ticketsError } = await supabaseAdmin
      .from('tickets')
      .select('id')
      .eq('assigned_technician_id', technicianId)
      .limit(1)

    if (ticketsError) {
      console.error('Error checking tickets:', ticketsError)
      return { success: false, message: 'Errore nel controllo dei ticket associati.' }
    }

    if (tickets && tickets.length > 0) {
      return {
        success: false,
        message: 'Impossibile eliminare: il tecnico ha uno storico interventi. Procedi con la disattivazione.'
      }
    }

    // 2. Safe to delete (No tickets associated)
    const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(technicianId)

    if (deleteError) {
      console.error('Error deleting auth user:', deleteError)
      // Fallback: try deleting profile directly if auth deletion fails
      const { error: profileDeleteError } = await supabaseAdmin
        .from('profiles')
        .delete()
        .eq('id', technicianId)

      if (profileDeleteError) {
        return { success: false, message: `Errore eliminazione: ${profileDeleteError.message}` }
      }
    }

    revalidatePath('/admin/technicians')
    return { success: true, message: 'Tecnico eliminato definitivamente.' }
  } catch (error) {
    if (error instanceof ZodError) return { success: false, message: error.issues[0].message }
    console.error(error)
    return { success: false, message: 'Errore durante l\'eliminazione' }
  }
}
