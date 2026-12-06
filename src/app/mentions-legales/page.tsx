import { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de l'association Claie des Sens. Informations sur l'éditeur du site, l'hébergement, la propriété intellectuelle et les conditions d'utilisation.",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegales() {
  return (
    <div className="flex flex-col min-h-screen bg-fond">
      {/* SECTION HERO */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-violet/5 border-b border-violet/10">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={[{ label: "Mentions légales" }]} />
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-heading tracking-tight text-texte mb-6">
              Mentions <span className="text-violet italic">légales</span>
            </h1>
            <p className="text-lg leading-8 text-texte-doux max-w-2xl mx-auto">
              Conformément aux dispositions des articles 6-III et 19 de la Loi
              n° 2004-575 du 21 juin 2004 pour la Confiance dans l&apos;économie
              numérique.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENU */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              1. Éditeur du site
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Le présent site est édité par l&apos;association{" "}
                <strong className="text-texte">CLAIE DES SENS</strong>,
                association loi 1901.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Siège social :</strong> Le Claie Des Lys, 9 route des
                  Terments, 01260 Haut Valromey
                </li>
                <li>
                  <strong>RNA :</strong> W743001831
                </li>
                <li>
                  <strong>SIRET :</strong> 797 680 816 00049
                </li>
                <li>
                  <strong>Téléphone :</strong> +33 7 88 26 52 30
                </li>
                <li>
                  <strong>Adresse e-mail :</strong>{" "}
                  contact.claiedessens@gmail.com
                </li>
                <li>
                  <strong>Directrice de la publication :</strong> Claie AVENTUR,
                  en sa qualité de Présidente.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              2. Hébergement du site
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Le site est hébergé par la société{" "}
                <strong className="text-texte">Vercel Inc.</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Adresse :</strong> 440 N Barranca Ave #4133 Covina, CA
                  91723, États-Unis
                </li>
                <li>
                  <strong>Site web :</strong>{" "}
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet hover:underline"
                  >
                    https://vercel.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              3. Propriété intellectuelle
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                L&apos;ensemble de ce site relève de la législation française et
                internationale sur le droit d&apos;auteur et la propriété
                intellectuelle. Tous les droits de reproduction sont réservés, y
                compris pour les documents téléchargeables et les
                représentations iconographiques et photographiques.
              </p>
              <p>
                La reproduction de tout ou partie de ce site sur un support
                électronique quel qu&apos;il soit est formellement interdite
                sauf autorisation expresse du directeur de la publication.
              </p>
              <p className="italic font-medium text-texte">
                « © CLAIE DES SENS - Tous droits réservés. Toute reproduction ou
                imitation des concepts et programmes de l&apos;Espace est
                interdite. »
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              4. Limitation de responsabilité
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                L&apos;association CLAIE DES SENS s&apos;efforce d&apos;assurer
                au mieux de ses possibilités l&apos;exactitude et la mise à jour
                des informations diffusées sur ce site. Toutefois, elle ne peut
                garantir l&apos;exactitude, la précision ou l&apos;exhaustivité
                des informations mises à disposition.
              </p>
              <p>
                En conséquence, l&apos;association décline toute responsabilité
                pour toute imprécision, inexactitude ou omission portant sur des
                informations disponibles sur ce site, ainsi que pour tous
                dommages résultant d&apos;une intrusion frauduleuse d&apos;un
                tiers ayant entraîné une modification des informations mises à
                disposition.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              5. Liens hypertextes
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Le site peut contenir des liens hypertextes vers d&apos;autres
                sites. L&apos;association CLAIE DES SENS n&apos;exerce aucun
                contrôle sur ces sites et décline toute responsabilité quant à
                leur contenu ou leurs pratiques en matière de protection des
                données.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              6. Droit applicable
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                Le présent site et ses mentions légales sont soumis au droit
                français. En cas de litige, les tribunaux français seront seuls
                compétents.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
