import { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et de protection des données personnelles de l'association Claie des Sens (RGPD).",
  alternates: {
    canonical: "/politique-de-confidentialite",
  },
};

export default function PolitiqueConfidentialite() {
  return (
    <div className="flex flex-col min-h-screen bg-fond">
      {/* SECTION HERO */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-violet/5 border-b border-violet/10">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={[{ label: "Politique de confidentialité" }]} />
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-heading tracking-tight text-texte mb-6">
              Politique de{" "}
              <span className="text-violet italic">confidentialité</span>
            </h1>
            <p className="text-lg leading-8 text-texte-doux max-w-2xl mx-auto">
              Protection de vos données personnelles (RGPD).
            </p>
          </div>
        </div>
      </section>

      {/* CONTENU */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              1. Responsable du traitement
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Le responsable du traitement des données à caractère personnel
                collectées sur le site{" "}
                <strong className="text-texte">www.claiedessens.com</strong> est{" "}
                <strong className="text-texte">
                  L&apos;ASSOCIATION CLAIE DES SENS
                </strong>
                .
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Adresse :</strong> Le Claie Des Lys, 9 route des
                  Terments, 01260 Haut Valromey
                </li>
                <li>
                  <strong>Contact :</strong> contact.claiedessens@gmail.com
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              2. Collecte des données personnelles
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Notre site a été conçu dans une démarche de minimisation des
                données.{" "}
                <strong>
                  Nous ne disposons d&apos;aucun formulaire de contact
                </strong>{" "}
                et ne collectons aucune donnée personnelle directement via le
                site.
              </p>
              <p>
                Si vous choisissez de nous contacter par e-mail ou par téléphone
                via les liens présents sur la page Contact, les informations que
                vous nous transmettez (nom, coordonnées, contenu de votre
                message) sont utilisées uniquement dans le but de répondre à
                votre demande.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              3. Utilisation des données
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Les données que vous nous transmettez volontairement sont
                traitées pour les finalités suivantes :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Répondre à vos questions et demandes d&apos;informations.
                </li>
                <li>
                  Organiser un premier entretien ou un accompagnement si vous en
                  faites la demande.
                </li>
                <li>
                  Gérer la relation avec les personnes accueillies (données de
                  contact, suivi).
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              4. Durée de conservation
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Les données de contact et de correspondance sont conservées
                pendant la durée nécessaire au traitement de votre demande. Si
                un accompagnement débute, les données sont conservées pendant la
                durée de la relation, puis conformément aux obligations légales
                de l&apos;association (archivage).
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              5. Vos droits
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et à la loi Informatique et Libertés, vous disposez des
                droits suivants :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Droit d&apos;accès à vos données personnelles.</li>
                <li>
                  Droit de rectification ou d&apos;effacement (droit à
                  l&apos;oubli).
                </li>
                <li>Droit à la limitation du traitement.</li>
                <li>Droit d&apos;opposition au traitement.</li>
                <li>Droit à la portabilité de vos données.</li>
              </ul>
              <p className="mt-4">
                Pour exercer ces droits, vous pouvez nous contacter par e-mail à{" "}
                <strong>contact.claiedessens@gmail.com</strong> ou par courrier
                à l&apos;adresse du siège social. Nous nous engageons à vous
                répondre dans un délai maximum d&apos;un mois.
              </p>
              <p>
                Si vous estimez, après nous avoir contactés, que vos droits ne
                sont pas respectés, vous pouvez adresser une réclamation à la
                CNIL (Commission Nationale de l&apos;Informatique et des
                Libertés) sur{" "}
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet hover:underline"
                >
                  www.cnil.fr
                </a>
                .
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              6. Cookies et traceurs
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Ce site n&apos;utilise{" "}
                <strong>
                  aucun cookie de traçage publicitaire ou analytique
                </strong>{" "}
                (pas de Google Analytics, pas de pixel Facebook, etc.).
              </p>
              <p>
                Seuls des cookies techniques strictement nécessaires au
                fonctionnement du site et à sa sécurité (gérés par
                l&apos;hébergeur Vercel) peuvent être déposés sur votre
                terminal. Ces cookies ne nécessitent pas votre consentement
                préalable.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              7. Sécurité
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Nous mettons en œuvre toutes les mesures techniques et
                organisationnelles appropriées pour garantir la sécurité et la
                confidentialité de vos données personnelles, et notamment pour
                empêcher qu&apos;elles soient déformées, endommagées, ou que des
                tiers non autorisés y aient accès (protocole HTTPS, en-têtes de
                sécurité stricts, etc.).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
