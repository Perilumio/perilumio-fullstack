'use server';
import { createClient } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { DELETE_CONFIRM_WORD } from '@/lib/account';

export type DeleteAccountResult =
  | { ok: true }
  | { ok: false; code: 'not_signed_in' | 'confirm_mismatch' | 'admin_blocked' | 'delete_failed'; message: string };

/**
 * Löscht das Konto der angemeldeten Person.
 * - Nur das eigene Konto: die User-ID kommt aus der Session, nie aus dem Formular.
 * - Die Löschung läuft serverseitig mit dem Service-Role-Key.
 * - Alle Nutzerdaten hängen per Fremdschlüssel (on delete cascade) an auth.users
 *   bzw. public.profiles und werden dadurch mitgelöscht.
 */
export async function deleteOwnAccount(confirmWord: string): Promise<DeleteAccountResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false, code: 'not_signed_in', message: 'Du bist nicht angemeldet.' };
  }

  if ((confirmWord ?? '').trim().toUpperCase() !== DELETE_CONFIRM_WORD) {
    return {
      ok: false,
      code: 'confirm_mismatch',
      message: `Bitte tippe ${DELETE_CONFIRM_WORD} ein, um die Löschung zu bestätigen.`,
    };
  }

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();
  if (profile?.role === 'admin') {
    return {
      ok: false,
      code: 'admin_blocked',
      message: 'Admin-Konten können nicht selbst gelöscht werden. Entferne zuerst die Admin-Rolle.',
    };
  }

  const { error } = await supabaseAdmin.auth.admin.deleteUser(user.id);
  if (error) {
    console.error('deleteOwnAccount: deleteUser fehlgeschlagen', error.message);
    return {
      ok: false,
      code: 'delete_failed',
      message: 'Die Löschung hat nicht geklappt. Bitte versuche es später nochmals oder schreib an perilumio@outlook.com.',
    };
  }

  // Defensiv: falls die Cascade auf profiles fehlt, Profil explizit entfernen.
  await supabaseAdmin.from('profiles').delete().eq('id', user.id);

  // Session-Cookies entfernen. Der User existiert nicht mehr, Fehler hier sind unkritisch.
  try {
    await supabase.auth.signOut();
  } catch {}

  return { ok: true };
}
