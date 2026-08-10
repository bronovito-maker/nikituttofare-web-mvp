'use client';

import { useEffect, useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import { createBrowserClient } from '@/lib/supabase-browser';

export default function AdminAccessPage() {
  const supabase = useMemo(() => createBrowserClient(), []);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  useEffect(() => {
    void supabase.auth
      .getUser()
      .then(({ data }) => setCurrentUser(data.user?.email ?? null))
      .catch(() => setCurrentUser(null));
  }, [supabase]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setStatus(null);

    try {
      const redirectTo = `${globalThis.location.origin}/auth/callback?next=/admin`;
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: redirectTo },
      });

      setStatus(
        error
          ? 'Accesso non disponibile. Verifica la configurazione del servizio e riprova.'
          : 'Controlla la tua email per il collegamento di accesso.',
      );
    } catch {
      setStatus('Servizio di accesso temporaneamente non raggiungibile. Riprova tra poco.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-white">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
          <Mail className="h-6 w-6" />
        </div>
        <h1 className="mt-6 text-3xl font-black">Accesso amministrativo</h1>
        <p className="mt-2 text-sm text-slate-400">Area interna riservata.</p>
        {currentUser && <p className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs text-amber-100">Sessione attuale: {currentUser}. Se non è l’account amministratore, inserisci qui l’email admin per ricevere un nuovo collegamento.</p>}
        <label className="mt-8 block text-sm font-bold" htmlFor="admin-email">Email</label>
        <input
          id="admin-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-slate-900 px-4 outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 h-12 w-full rounded-xl bg-blue-600 font-black hover:bg-blue-500 disabled:opacity-60"
        >
          {isLoading ? 'Invio in corso...' : 'Invia collegamento'}
        </button>
        {status && <p aria-live="polite" className="mt-4 text-sm text-slate-300">{status}</p>}
      </form>
    </main>
  );
}
