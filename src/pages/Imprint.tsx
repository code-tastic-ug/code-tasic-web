import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

const Imprint = () => {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Codetastic GmbH</h2>
        <p>
          Am Reitplatz 2b
          <br />
          65779 Kelkheim
        </p>
        <p>
          Telefon: <a href={SITE.phoneHref}>{SITE.phone}</a>
          <br />
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </section>

      <section>
        <h3>Vertreten durch</h3>
        <p>Florian Klotz, Geschäftsführer</p>
      </section>

      <section>
        <h3>Registereintrag</h3>
        <p>
          Eingetragen im Handelsregister.
          <br />
          Registergericht: Amtsgericht Königstein
          <br />
          Registernummer: HRB 9543
        </p>
      </section>

      <section>
        <h3>Umsatzsteuer-ID</h3>
        <p>
          Umsatzsteuer-Identifikationsnummer nach § 27a Umsatzsteuergesetz:
          <br />
          DE 813 775 393
        </p>
      </section>

      <section>
        <h3>Verantwortlich für den Inhalt</h3>
        <p>Florian Klotz, Anschrift wie oben.</p>
      </section>

      <p>
        Hinweise zum Umgang mit Ihren Daten finden Sie in der{" "}
        <Link href="/datenschutz">Datenschutzerklärung</Link>.
      </p>
    </LegalPage>
  );
};

export default Imprint;
