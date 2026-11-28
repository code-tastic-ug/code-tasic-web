import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

const Privacy = () => {
  return (
    <LegalPage title="Datenschutzerklärung">
      <p>
        Nachfolgend informieren wir Sie über die Erhebung und Verwendung personenbezogener Daten bei
        der Nutzung dieser Website. Wir beachten dabei das für Deutschland geltende Datenschutzrecht,
        insbesondere die Datenschutz-Grundverordnung (DSGVO). Sie können diese Erklärung jederzeit
        auf unserer Website abrufen.
      </p>

      <section>
        <h2>Verantwortlicher</h2>
        <p>
          Codetastic GmbH, Am Reitplatz 2b, 65779 Kelkheim, vertreten durch Florian Klotz.
          <br />
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, Telefon:{" "}
          <a href={SITE.phoneHref}>{SITE.phone}</a>. Weitere Angaben im{" "}
          <Link href="/imprint">Impressum</Link>.
        </p>
      </section>

      <section>
        <h2>Besuch der Website</h2>
        <p>
          Sie können unsere Website ohne Angabe personenbezogener Daten besuchen. Beim Aufruf der
          Seiten verarbeitet unser Hosting-Anbieter technisch notwendige Daten (IP-Adresse,
          Zeitpunkt des Zugriffs, aufgerufene Seite, Browsertyp) in Server-Logs, um die Website
          auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO). Hosting-Anbieter ist Vercel
          Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA; die Auslieferung erfolgt über
          Server in der EU (Region Frankfurt). Mit Vercel besteht ein Vertrag zur
          Auftragsverarbeitung; soweit Daten in die USA übermittelt werden, geschieht dies auf
          Grundlage der EU-Standardvertragsklauseln. Diese Website setzt keine Analyse- oder
          Tracking-Dienste ein und verwendet keine Cookies zu Werbezwecken.
        </p>
      </section>

      <section>
        <h2>Kontaktformular</h2>
        <p>
          Wenn Sie uns über das Kontaktformular eine Anfrage senden, verarbeiten wir die von Ihnen
          angegebenen Daten (Name, optional Unternehmen, E-Mail-Adresse oder Telefonnummer sowie
          Ihre Nachricht) ausschließlich, um Ihre Anfrage zu beantworten und einen Termin für das
          Erstgespräch zu vereinbaren (Art. 6 Abs. 1 lit. b DSGVO). Das Formular wird auf einem
          Server von Vercel in der EU (Region Frankfurt) entgegengenommen. Die Zustellung der
          E-Mail erfolgt über den E-Mail-Dienst SendGrid der Twilio Inc., 101 Spear Street, San
          Francisco, CA 94105, USA. Mit Twilio besteht ein Vertrag zur Auftragsverarbeitung; die
          Übermittlung in die USA stützt sich auf die EU-Standardvertragsklauseln. Ihre Angaben
          werden gelöscht, sobald die Anfrage abgeschlossen ist und keine gesetzlichen
          Aufbewahrungspflichten entgegenstehen.
        </p>
      </section>

      <section>
        <h2>Weitergabe an Dritte</h2>
        <p>
          Eine Weitergabe Ihrer Daten an Dritte erfolgt nur, wenn dies zur Bearbeitung Ihrer Anfrage
          erforderlich ist (siehe Kontaktformular), Sie eingewilligt haben oder wir gesetzlich dazu
          verpflichtet sind.
        </p>
      </section>

      <section>
        <h2>Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft über die zu Ihrer Person gespeicherten Daten, auf
          Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit sowie das
          Recht, einer Verarbeitung zu widersprechen. Eine erteilte Einwilligung können Sie jederzeit
          mit Wirkung für die Zukunft widerrufen. Wenden Sie sich dazu an die oben genannten
          Kontaktdaten. Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
          beschweren.
        </p>
      </section>

      <section>
        <h2>Sicherheit der Datenübertragung</h2>
        <p>
          Diese Website nutzt eine TLS-Verschlüsselung. Wir weisen darauf hin, dass die
          Datenübertragung im Internet, etwa bei der Kommunikation per E-Mail, Sicherheitslücken
          aufweisen kann und ein lückenloser Schutz vor dem Zugriff durch Dritte nicht möglich ist.
        </p>
      </section>
    </LegalPage>
  );
};

export default Privacy;
