'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { deleteOwnAccount } from '@/app/actions/account';
import { DELETE_CONFIRM_WORD } from '@/lib/account';

const dangerStyle: React.CSSProperties = {
  borderColor: 'rgba(255,92,122,.45)',
  color: '#ff8fa5',
  background: 'rgba(255,92,122,.10)',
};

export function DeleteAccountCard({ isAdmin }: { isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  const [word, setWord] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = word.trim().toUpperCase() === DELETE_CONFIRM_WORD;

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function close() {
    if (isPending) return;
    setOpen(false);
    setWord('');
    setError(null);
  }

  function onConfirm() {
    setError(null);
    startTransition(async () => {
      const res = await deleteOwnAccount(word);
      if (res.ok) {
        // Harte Navigation, damit kein Zustand der alten Session übrig bleibt.
        window.location.replace('/konto-loeschen?geloescht=1');
        return;
      }
      setError(res.message);
    });
  }

  return (
    <div className="card stack" data-testid="profile-delete-account-card">
      <h2>Konto löschen</h2>
      <p className="muted">
        Löscht dein Konto und alle zugehörigen Daten endgültig: Profil, Fortschritt, XP, Streak,
        Battles und Freundschaften. Das kann nicht rückgängig gemacht werden.
      </p>
      {isAdmin ? (
        <p className="muted" data-testid="profile-delete-account-admin-hint">
          Admin-Konten können nicht selbst gelöscht werden.
        </p>
      ) : (
        <button
          type="button"
          className="btn"
          style={dangerStyle}
          onClick={() => setOpen(true)}
          data-testid="profile-delete-account-open"
        >
          Konto löschen
        </button>
      )}

      {open && (
        <div
          className="rankup-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
          data-testid="delete-account-dialog"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="card stack" style={{ maxWidth: 420, width: '100%' }}>
            <h2 id="delete-account-title" style={{ margin: 0 }}>Konto wirklich löschen?</h2>
            <p className="muted" style={{ margin: 0 }}>
              Alle deine Daten werden sofort und endgültig gelöscht. Tippe zur Bestätigung{' '}
              <strong>{DELETE_CONFIRM_WORD}</strong> ein.
            </p>
            <input
              ref={inputRef}
              className="input"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder={DELETE_CONFIRM_WORD}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              aria-label={`Zur Bestätigung ${DELETE_CONFIRM_WORD} eintippen`}
              data-testid="delete-account-confirm-input"
              disabled={isPending}
            />
            {error && (
              <p className="field-error" role="alert" data-testid="delete-account-error">
                {error}
              </p>
            )}
            <div className="grid grid-2" style={{ gap: 10 }}>
              <button
                type="button"
                className="btn"
                onClick={close}
                disabled={isPending}
                data-testid="delete-account-cancel"
              >
                Abbrechen
              </button>
              <button
                type="button"
                className="btn"
                style={{ ...dangerStyle, opacity: matches && !isPending ? 1 : 0.5 }}
                onClick={onConfirm}
                disabled={!matches || isPending}
                data-testid="delete-account-confirm"
              >
                {isPending ? 'Wird gelöscht …' : 'Endgültig löschen'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
