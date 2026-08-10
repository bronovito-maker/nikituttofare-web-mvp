export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      [tableName: string]: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: readonly unknown[]
      }
      import_batches: {
        Row: {
          candidates_found: number | null
          candidates_imported: number | null
          completed_at: string | null
          created_at: string
          duplicates_confirmed: number | null
          error_message: string | null
          id: string
          parser_version: string | null
          schema_version: number | null
          source_file: string
          source_fingerprint: string
          source_type: string
          status: Database["public"]["Enums"]["import_batch_status"]
        }
        Insert: {
          candidates_found?: number | null
          candidates_imported?: number | null
          completed_at?: string | null
          created_at?: string
          duplicates_confirmed?: number | null
          error_message?: string | null
          id?: string
          parser_version?: string | null
          schema_version?: number | null
          source_file: string
          source_fingerprint: string
          source_type: string
          status?: Database["public"]["Enums"]["import_batch_status"]
        }
        Update: {
          candidates_found?: number | null
          candidates_imported?: number | null
          completed_at?: string | null
          created_at?: string
          duplicates_confirmed?: number | null
          error_message?: string | null
          id?: string
          parser_version?: string | null
          schema_version?: number | null
          source_file?: string
          source_fingerprint?: string
          source_type?: string
          status?: Database["public"]["Enums"]["import_batch_status"]
        }
        Relationships: []
      }
      job_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          job_id: string
          label: string | null
          mime_type: string
          source: string
        }
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          job_id: string
          label?: string | null
          mime_type: string
          source?: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          job_id?: string
          label?: string | null
          mime_type?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_attachments_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_events: {
        Row: {
          amount: number | null
          created_at: string
          event_date: string
          event_type: Database["public"]["Enums"]["job_event_type"]
          id: string
          import_batch_id: string | null
          job_id: string
          manual_override: boolean
          note: string | null
          source: string
          source_reference: string | null
          title: string | null
        }
        Insert: {
          amount?: number | null
          created_at?: string
          event_date: string
          event_type: Database["public"]["Enums"]["job_event_type"]
          id?: string
          import_batch_id?: string | null
          job_id: string
          manual_override?: boolean
          note?: string | null
          source?: string
          source_reference?: string | null
          title?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string
          event_date?: string
          event_type?: Database["public"]["Enums"]["job_event_type"]
          id?: string
          import_batch_id?: string | null
          job_id?: string
          manual_override?: boolean
          note?: string | null
          source?: string
          source_reference?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_events_import_batch_id_fkey"
            columns: ["import_batch_id"]
            isOneToOne: false
            referencedRelation: "import_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_events_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          categoria: Database["public"]["Enums"]["job_category"] | null
          cliente: string
          confidence: number | null
          created_at: string
          deleted_at: string | null
          data_lavoro: string | null
          data_primo_contatto: string | null
          descrizione: string | null
          id: string
          import_batch_id: string | null
          incassato: number | null
          job_id: string
          manual_override: boolean
          materiali: Json | null
          note: string | null
          ore_lavoro: number | null
          preventivo: number | null
          source_file: string | null
          source_fingerprint: string | null
          source_reference: string | null
          source_type: string | null
          stato: Database["public"]["Enums"]["job_status"]
          updated_at: string
        }
        Insert: {
          categoria?: Database["public"]["Enums"]["job_category"] | null
          cliente: string
          confidence?: number | null
          created_at?: string
          deleted_at?: string | null
          data_lavoro?: string | null
          data_primo_contatto?: string | null
          descrizione?: string | null
          id?: string
          import_batch_id?: string | null
          incassato?: number | null
          job_id?: string
          manual_override?: boolean
          materiali?: Json | null
          note?: string | null
          ore_lavoro?: number | null
          preventivo?: number | null
          source_file?: string | null
          source_fingerprint?: string | null
          source_reference?: string | null
          source_type?: string | null
          stato?: Database["public"]["Enums"]["job_status"]
          updated_at?: string
        }
        Update: {
          categoria?: Database["public"]["Enums"]["job_category"] | null
          cliente?: string
          confidence?: number | null
          created_at?: string
          deleted_at?: string | null
          data_lavoro?: string | null
          data_primo_contatto?: string | null
          descrizione?: string | null
          id?: string
          import_batch_id?: string | null
          incassato?: number | null
          job_id?: string
          manual_override?: boolean
          materiali?: Json | null
          note?: string | null
          ore_lavoro?: number | null
          preventivo?: number | null
          source_file?: string | null
          source_fingerprint?: string | null
          source_reference?: string | null
          source_type?: string | null
          stato?: Database["public"]["Enums"]["job_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_import_batch_id_fkey"
            columns: ["import_batch_id"]
            isOneToOne: false
            referencedRelation: "import_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          business_name: string | null
          coverage_area: string | null
          created_at: string
          email: string
          first_name: string | null
          full_name: string | null
          id: string
          is_active: boolean | null
          last_name: string | null
          loyalty_level: string | null
          loyalty_points: number | null
          phone: string | null
          pin: string | null
          primary_role: string | null
          role: string
          status: string | null
          user_type: string | null
          vat_number: string | null
        }
        Insert: {
          business_name?: string | null
          coverage_area?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          full_name?: string | null
          id: string
          is_active?: boolean | null
          last_name?: string | null
          loyalty_level?: string | null
          loyalty_points?: number | null
          phone?: string | null
          pin?: string | null
          primary_role?: string | null
          role?: string
          status?: string | null
          user_type?: string | null
          vat_number?: string | null
        }
        Update: {
          business_name?: string | null
          coverage_area?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          last_name?: string | null
          loyalty_level?: string | null
          loyalty_points?: number | null
          phone?: string | null
          pin?: string | null
          primary_role?: string | null
          role?: string
          status?: string | null
          user_type?: string | null
          vat_number?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [viewName: string]: {
        Row: Record<string, any>
      }
    }
    Functions: {
      [functionName: string]: {
        Args: Record<string, any>
        Returns: any
      }
      is_admin: { Args: never; Returns: boolean }
      next_job_id: { Args: never; Returns: string }
    }
    Enums: {
      import_batch_status:
        | "caricata"
        | "in_analisi"
        | "pronta"
        | "confermata"
        | "scartata"
        | "errore"
      job_category:
        | "Cartongesso"
        | "Muratura"
        | "Elettrico"
        | "Idraulica"
        | "Tinteggiatura"
        | "Serramenti"
        | "Climatizzazione"
        | "Automazione tapparelle"
        | "Montaggio mobili"
        | "Manutenzione"
        | "Altro"
      job_event_type:
        | "Primo contatto"
        | "Preventivo inviato"
        | "Preventivo accettato"
        | "Sopralluogo"
        | "Lavoro programmato"
        | "Lavoro iniziato"
        | "Lavoro completato"
        | "Pagamento ricevuto"
        | "Nota di avanzamento"
      job_status:
        | "Preventivo"
        | "In attesa"
        | "Programmato"
        | "In corso"
        | "Completato"
        | "Rifiutato"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      import_batch_status: [
        "caricata",
        "in_analisi",
        "pronta",
        "confermata",
        "scartata",
        "errore",
      ],
      job_category: [
        "Cartongesso",
        "Muratura",
        "Elettrico",
        "Idraulica",
        "Tinteggiatura",
        "Serramenti",
        "Climatizzazione",
        "Automazione tapparelle",
        "Montaggio mobili",
        "Manutenzione",
        "Altro",
      ],
      job_event_type: [
        "Primo contatto",
        "Preventivo inviato",
        "Preventivo accettato",
        "Sopralluogo",
        "Lavoro programmato",
        "Lavoro iniziato",
        "Lavoro completato",
        "Pagamento ricevuto",
        "Nota di avanzamento",
      ],
      job_status: [
        "Preventivo",
        "In attesa",
        "Programmato",
        "In corso",
        "Completato",
        "Rifiutato",
      ],
    },
  },
} as const
