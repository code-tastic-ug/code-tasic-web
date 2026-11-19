
import { Mail, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/site/Navbar";

const Imprint = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-36">
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-12">
          Impressum
        </h2>

        <div className="max-w-3xl mx-auto space-y-8">
          {/* Company Info */}
          <div className="space-y-2">
            <h3 className="text-xl font-medium mb-4">CodeTastic GmbH</h3>
            <p>Am Reitplatz 2b</p>
            <p>65779 Kelkheim</p>

            <div className="flex items-center gap-2 mt-4">
              <Phone className="w-4 h-4" />
              <a href="tel:+4915125940453" className="hover:text-primary">
                +49 151 259404 53
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:florian@codetastic.io"
                className="hover:text-primary"
              >
                florian@codetastic.io
              </a>
            </div>
          </div>

          <Separator />

          {/* Legal Representative */}
          <div>
            <h3 className="text-lg font-medium mb-2">Vertreten durch:</h3>
            <p>Florian Klotz</p>
          </div>

          {/* Registration */}
          <div>
            <h3 className="text-lg font-medium mb-2">Registereintrag:</h3>
            <p>Eingetragen im Handelsregister.</p>
            <p>Registergericht: Amtsgericht Königstein</p>
            <p>Registernummer: HRB 9543</p>
          </div>

          {/* VAT ID */}
          <div>
            <h3 className="text-lg font-medium mb-2">Umsatzsteuer-ID:</h3>
            <p>
              Umsatzsteuer-Identifikationsnummer nach §27a Umsatzsteuergesetz:
            </p>
            <p>DE 813 775 393</p>
          </div>

          <Separator />

          {/* Privacy Policy */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Datenschutzerklärung</h3>
            <div className="prose prose-sm max-w-none text-gray-600">
              <p>
                Nachfolgend möchten wir Sie über unsere Datenschutzerklärung
                informieren. Sie finden hier Informationen über die Erhebung und
                Verwendung persönlicher Daten bei der Nutzung unserer Webseite.
                Wir beachten dabei das für Deutschland geltende
                Datenschutzrecht. Sie können diese Erklärung jederzeit auf
                unserer Webseite abrufen.
              </p>

              <p className="mt-4">
                Wir weisen ausdrücklich darauf hin, dass die Datenübertragung im
                Internet (z.B. bei der Kommunikation per E-Mail)
                Sicherheitslücken aufweisen und nicht lückenlos vor dem Zugriff
                durch Dritte geschützt werden kann.
              </p>

              <h4 className="text-lg font-medium mt-6 mb-2">
                Personenbezogene Daten
              </h4>
              <p>
                Sie können unsere Webseite ohne Angabe personenbezogener Daten
                besuchen. Soweit auf unseren Seiten personenbezogene Daten (wie
                Name, Anschrift oder E-Mail Adresse) erhoben werden, erfolgt
                dies, soweit möglich, auf freiwilliger Basis. Diese Daten werden
                ohne Ihre ausdrückliche Zustimmung nicht an Dritte
                weitergegeben.
              </p>

              <h4 className="text-lg font-medium mt-6 mb-2">
                Google Analytics
              </h4>
              <p>
                Diese Website benutzt Google Analytics, einen Webanalysedienst
                der Google Inc. ("Google"). Google Analytics verwendet sog.
                "Cookies", Textdateien, die auf Ihrem Computer gespeichert
                werden und die eine Analyse der Benutzung der Website durch Sie
                ermöglichen.
              </p>

              <h4 className="text-lg font-medium mt-6 mb-2">Auskunftsrecht</h4>
              <p>
                Sie haben das jederzeitige Recht, sich unentgeltlich und
                unverzüglich über die zu Ihrer Person erhobenen Daten zu
                erkundigen. Sie haben das jederzeitige Recht, Ihre Zustimmung
                zur Verwendung Ihrer angegeben persönlichen Daten mit Wirkung
                für die Zukunft zu widerrufen. Zur Auskunftserteilung wenden Sie
                sich bitte an den Anbieter unter den Kontaktdaten im Impressum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Imprint;
