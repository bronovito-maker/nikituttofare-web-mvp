'use client';

import { useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import { createBrowserClient } from '@/lib/supabase-browser';

export default function AdminAccessPage() {
  const supabase = useMemo(() => createBrowserClient(), []);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setStatus(null);

    const redirectTo = `${globalThis.location.origin}/auth/callback?next=/admin`;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo },
    });

    setStatus(error ? error.message : 'Controlla la tua email per il collegamento di accesso.');
    setIsLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-white">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
          <Mail className="h-6 w-6" />
        </div>
        <h1 className="mt-6 text-3xl font-black">Accesso amministrativo</h1>
        <p className="mt-2 text-sm text-slate-400">Area interna riservata.</p>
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
        {status && <p className="mt-4 text-sm text-slate-300">{status}</p>}
      </form>
    </main>
  );
}
