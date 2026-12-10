import Link from "next/link";
import { site } from "@/content/site";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Datenschutz",
  description:
    "Technische Datenschutzhinweise von GlanzProServices. Die Erklärung ist noch nicht rechtlich freigegeben.",
  path: "/datenschutz",
  index: false,
});

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Rechtliches"
        title="Datenschutz"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Datenschutz", path: "/datenschutz" },
        ]}
      >
        <p>
          Diese Seite beschreibt, was die Website nach dem aktuellen Stand tut.
          Sie ist keine geprüfte Datenschutzerklärung und keine Aussage, dass
          die DSGVO oder das TDDDG bereits erfüllt sind.
        </p>
      </PageIntro>
      <Container className="max-w-3xl space-y-12 py-16 text-lg leading-relaxed sm:py-20">
        <section aria-labelledby="verantwortlich-heading">
          <h2 id="verantwortlich-heading" className="font-display text-3xl font-medium text-navy-950">
            Verantwortlicher
          </h2>
          <p className="mt-4 text-muted">
            {site.owner}, {site.name}, {site.street}, {site.postalCode} {site.city},{" "}
            {site.country}. Telefon{" "}
            <a href={site.phoneHref} className="brand-link">
              {site.phoneDisplay}
            </a>
            . Eine E-Mail-Adresse des Verantwortlichen ist nicht veröffentlicht
            und muss vor dem öffentlichen Start ergänzt werden.
          </p>
        </section>

        <section aria-labelledby="anfrage-heading">
          <h2 id="anfrage-heading" className="font-display text-3xl font-medium text-navy-950">
            Angebotsanfrage
          </h2>
          <p className="mt-4 text-muted">
            Das Formular fragt Name, E-Mail, Telefon, Kundentyp, bei Gewerbe
            optional den Firmennamen, die Leistung, den Ort, den gewünschten
            Kontaktweg, optional ein Datum und optional eine Nachricht ab. Die
            Website legt dafür keine eigene Datenbank an. Ist der Versand
            eingerichtet, geht der Inhalt als E-Mail an das hinterlegte Postfach.
            Ist er nicht eingerichtet, wird nichts zugestellt und es gibt keine
            Bestätigung.
          </p>
          <p className="mt-4 text-muted">
            Die vorgesehene Grundlage ist die vorvertragliche Anfrage. Das muss
            rechtlich noch bestätigt werden. Eine Aufbewahrungsfrist für das
            Postfach ist nicht festgelegt. Der Inhaber muss sie bestimmen und
            die Nachrichten danach löschen.
          </p>
        </section>

        <section aria-labelledby="empfaenger-heading">
          <h2 id="empfaenger-heading" className="font-display text-3xl font-medium text-navy-950">
            Empfänger und Dienste
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-muted">
            <li>
              E-Mail-Versand: der in der Serverkonfiguration genannte Mailserver.
              Sein Anbieter ist in der Website nicht benannt.
            </li>
            <li>
              Hosting: der Betreiber des Webservers kann Verbindungsdaten
              protokollieren. Anbieter und Speicherdauer sind hier nicht
              hinterlegt und müssen ergänzt werden.
            </li>
            <li>
              Telefon, WhatsApp, Instagram und TikTok werden erst geöffnet, wenn
              Sie den jeweiligen Link wählen. WhatsApp und Instagram gehören zu
              Meta. TikTok ist ein eigener Dienst. Dabei kann eine Übermittlung
              außerhalb der EU stattfinden. Die passende Übermittlungsgrundlage
              ist noch nicht dokumentiert.
            </li>
            <li>
              Auf der Startseite, unter Kontakt und unter Einsatzgebiet ist eine
              Google-Karte eingebettet. Sie zeigt den Standort {site.street},{" "}
              {site.postalCode} {site.city}. Beim Laden der Karte kann Google
              die IP-Adresse erhalten und Cookies setzen. Der Link „Route in
              Google Maps planen“ öffnet Google zusätzlich in einem neuen Tab.
            </li>
          </ul>
        </section>

        <section aria-labelledby="cookies-heading">
          <h2 id="cookies-heading" className="font-display text-3xl font-medium text-navy-950">
            Cookies und lokale Speicherung
          </h2>
          <p className="mt-4 text-muted">
            Die eigene Website setzt keine Analyse-, Marketing- oder
            Statistik-Cookies. Die eingebettete Google-Karte kann Cookies von
            Google setzen, sobald sie geladen wird. Ein Einwilligungsbanner ist
            dafür noch nicht eingerichtet.
          </p>
        </section>

        <section aria-labelledby="schriften-heading">
          <h2 id="schriften-heading" className="font-display text-3xl font-medium text-navy-950">
            Schriften und eingebettete Inhalte
          </h2>
          <p className="mt-4 text-muted">
            Überschriften und das Logo nutzen Plus Jakarta Sans, der Fließtext
            Inter. Beide Schriften werden mit der Website ausgeliefert. Beim
            Aufruf wird keine Verbindung zu Google Fonts aufgebaut. Es gibt kein
            Google Analytics und kein eingebettetes Video. Kundenstimmen werden
            direkt auf der Website angezeigt. Solange nur Beispieldaten
            eingetragen sind, sind sie als Beispiel gekennzeichnet. Dabei wird
            kein externer Bewertungsdienst geladen. Die Google-Karte ist auf
            den Seiten mit dem Standort eingebettet.
          </p>
        </section>

        <section aria-labelledby="rechte-heading">
          <h2 id="rechte-heading" className="font-display text-3xl font-medium text-navy-950">
            Ihre Rechte
          </h2>
          <p className="mt-4 text-muted">
            Sie können Auskunft, Berichtigung, Löschung, Einschränkung der
            Verarbeitung und Datenübertragbarkeit verlangen und einer
            Verarbeitung widersprechen, soweit das Recht das vorsieht. Eine
            Beschwerde können Sie bei einer Datenschutzaufsichtsbehörde
            einreichen. Für einen Verantwortlichen mit Sitz in Hagen ist das
            voraussichtlich die Landesbeauftragte für Datenschutz und
            Informationsfreiheit Nordrhein-Westfalen, Kavalleriestraße 2–4,
            40213 Düsseldorf. Ob diese Behörde zuständig ist, muss bestätigt
            werden.
          </p>
          <p className="mt-4">
            <Link href="/kontakt" className="brand-link inline-flex min-h-11 items-center">
              Kontakt
            </Link>
          </p>
        </section>
      </Container>
    </>
  );
}
