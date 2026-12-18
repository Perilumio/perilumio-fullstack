import Link from 'next/link';

export const metadata = { title: 'Konto löschen - Perilumio' };

// Öffentliche Seite ohne Login. Diese URL wird in der Google Play Console
// als Link zur Kontolöschung hinterlegt.
export default async function KontoLoeschenPage({
  searchParams,
}: {
  searchParams: Promise<{ geloescht?: string }>;
}) {
  const { geloescht } = await searchParams;
  const deleted = geloescht === '1';

  return (
    <main className="container">
      <section className="card stack" style={{ maxWidth: 760, margin: '6vh auto' }} data-testid="konto-loeschen-page">
        <span className="pill">Konto löschen</span>

        {deleted ? (
          <div className="stack" data-testid="konto-loeschen-success">
            <h1>Dein Konto wurde gelöscht</h1>
            <p className="muted">
              Dein Konto und alle zugehörigen Daten wurden endgültig entfernt. Danke, dass du mit
              Perilumio gelernt hast.
            </p>
            <Link href="/" className="btn" data-testid="konto-loeschen-home-link">
              Zur Startseite
            </Link>
          </div>
        ) : (
          <>
            <h1>Perilumio-Konto löschen</h1>
            <p className="muted">
              Perilumio ist eine Lern- und Quizplattform für Schweizer Berufslernende, angeboten von
              BROjects (Roger Bleuler, Sursee). Hier erfährst du, wie du dein Konto und deine Daten
              löschen kannst.
            </p>

            <h2>Weg 1: Selbst in der App oder im Browser</h2>
            <ol data-testid="konto-loeschen-steps">
              <li>Melde dich bei Perilumio an.</li>
              <li>Öffne dein Profil.</li>
              <li>Tippe ganz unten auf «Konto löschen».</li>
              <li>Tippe zur Bestätigung LÖSCHEN ein und bestätige mit «Endgültig löschen».</li>
            </ol>
            <p className="muted">Die Löschung erfolgt sofort.</p>
            <Link href="/login" className="btn btn-primary" data-testid="konto-loeschen-login-link">
              Zur Anmeldung
            </Link>

            <h2>Weg 2: Per E-Mail</h2>
            <p>
              Wenn du dich nicht mehr anmelden kannst, schreib von der E-Mail-Adresse deines Kontos an{' '}
              <a
                href="mailto:perilumio@outlook.com?subject=Perilumio%20-%20Konto%20l%C3%B6schen"
                data-testid="konto-loeschen-mail-link"
              >
                perilumio@outlook.com
              </a>{' '}
              mit dem Betreff «Konto löschen». Wir löschen dein Konto innerhalb von 30 Tagen und
              bestätigen dir die Löschung per E-Mail.
            </p>

            <h2>Welche Daten gelöscht werden</h2>
            <ul data-testid="konto-loeschen-data-list">
              <li>Login-Daten (E-Mail-Adresse und Passwort)</li>
              <li>Profil mit Benutzername und Avatar</li>
              <li>Lernfortschritt, Quiz-Versuche, XP, Level und Streak</li>
              <li>Battles und Battle-Antworten</li>
              <li>Freundschaften und Freundschaftsanfragen</li>
              <li>Nutzungsstatistik (Sitzungen in der App)</li>
            </ul>
            <p className="muted">
              Es werden keine Daten aufbewahrt, die dir nach der Löschung noch zugeordnet werden
              können. Technische Battle-Protokolle bleiben ohne Bezug zu deiner Person bestehen.
            </p>
          </>
        )}

        <p className="muted" style={{ fontSize: 13 }}>
          <Link href="/datenschutz">Datenschutz</Link> · <Link href="/impressum">Impressum</Link>
        </p>
      </section>
    </main>
  );
}
