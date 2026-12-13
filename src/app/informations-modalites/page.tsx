import { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Informations et Modalités",
  description:
    "Consultez les informations et modalités d'accueil de l'association Claie des Sens.",
  alternates: {
    canonical: "/informations-et-modalites",
  },
};

export default function InformationsModalitesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-fond">
      {/* SECTION HERO */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-violet/5 border-b border-violet/10">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={[{ label: "Informations et Modalités" }]} />
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-heading tracking-tight text-texte mb-6">
              Informations et Modalités
            </h1>
            <p className="text-lg leading-8 text-texte-doux max-w-2xl mx-auto">
              Association Claie des Sens
            </p>
          </div>
        </div>
      </section>

      {/* CONTENU */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* 1. Objet des accompagnements */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-4">
              1. Objet des accompagnements
            </h2>
            <p className="text-texte-doux leading-relaxed mb-4">
              L&apos;association CLAIE DES SENS accueille et accompagne les
              personnes confrontées à des situations de vulnérabilité, de
              violences, d&apos;isolement ou de rupture de vie.
            </p>
            <p className="text-texte-doux leading-relaxed">
              Ses actions ont pour objectif de favoriser le rétablissement, la
              reconstruction personnelle et le cheminement vers
              l&apos;autonomie, dans un environnement sécurisant, respectueux du
              rythme et des besoins de chacun.
            </p>
          </div>

          {/* 2. Modalités d'accueil et d'évaluation */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-4">
              2. Modalités d&apos;accueil et d&apos;évaluation
            </h2>
            <p className="text-texte-doux leading-relaxed mb-4">
              L&apos;accueil s&apos;effectue sur rendez-vous, à
              l&apos;initiative de la personne concernée ou à la suite
              d&apos;une orientation par un professionnel, une association ou
              une institution.
            </p>
            <p className="text-texte-doux leading-relaxed mb-4">
              Un entretien préalable permet d&apos;évaluer la situation, les
              besoins et l&apos;adéquation entre l&apos;accompagnement recherché
              et les moyens de l&apos;association.
            </p>
            <p className="text-texte-doux leading-relaxed mb-4">
              Cette évaluation prend notamment en considération :
            </p>
            <ul className="list-disc pl-6 space-y-2 text-texte-doux leading-relaxed mb-4">
              <li>
                L&apos;origine de l&apos;orientation vers l&apos;association.
              </li>
              <li>La situation personnelle et les besoins exprimés.</li>
              <li>
                L&apos;état de santé de la personne et les éventuels suivis
                médicaux spécialisés.
              </li>
              <li>
                Les conditions nécessaires à un accueil adapté et sécurisé.
              </li>
            </ul>
            <p className="text-texte-doux leading-relaxed">
              Les informations recueillies sont traitées dans le respect de leur
              confidentialité.
            </p>
          </div>

          {/* 3. Nature des accompagnements */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-4">
              3. Nature des accompagnements
            </h2>
            <p className="text-texte-doux leading-relaxed mb-4">
              Selon les besoins identifiés et les possibilités d&apos;accueil de
              l&apos;association, les actions peuvent comprendre :
            </p>
            <ul className="list-disc pl-6 space-y-2 text-texte-doux leading-relaxed mb-4">
              <li>Des entretiens et accompagnements individuels.</li>
              <li>Des groupes de parole et des espaces d&apos;écoute.</li>
              <li>Des ateliers d&apos;expression et de création.</li>
              <li>Des actions de soutien destinées aux proches aidants.</li>
              <li>Des séjours de répit et de ressourcement.</li>
            </ul>
            <p className="text-texte-doux leading-relaxed">
              Les modalités, la fréquence et la durée sont définies selon la
              situation de chaque bénéficiaire et la nature de
              l&apos;accompagnement proposé.
            </p>
          </div>

          {/* 4. Modalités de prise en charge financière */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-4">
              4. Modalités de prise en charge financière
            </h2>
            <p className="text-texte-doux leading-relaxed mb-4">
              L&apos;association privilégie la gratuité des accompagnements pour
              les bénéficiaires.
            </p>
            <p className="text-texte-doux leading-relaxed mb-4">
              Le financement des actions peut être assuré par des dons, des
              subventions ou des prises en charge convenues avec des organismes
              partenaires.
            </p>
            <p className="text-texte-doux leading-relaxed mb-4">
              La mise en œuvre d&apos;un accompagnement dépend des possibilités
              d&apos;accueil, de l&apos;évaluation préalable et des moyens
              financiers effectivement disponibles.
            </p>
            <p className="text-texte-doux leading-relaxed">
              Les modalités de financement sont définies avec les organismes
              concernés, sans faire peser les frais des accompagnements financés
              sur les bénéficiaires.
            </p>
          </div>

          {/* 5. Complémentarité avec les dispositifs existants */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-4">
              5. Complémentarité avec les dispositifs existants
            </h2>
            <p className="text-texte-doux leading-relaxed mb-4">
              Les accompagnements proposés par CLAIE DES SENS s&apos;inscrivent
              dans une démarche complémentaire aux interventions médicales,
              psychologiques, sociales et institutionnelles.
            </p>
            <p className="text-texte-doux leading-relaxed mb-4">
              Ils ne se substituent pas aux soins médicaux ou aux suivis
              spécialisés nécessaires.
            </p>
            <p className="text-texte-doux leading-relaxed">
              L&apos;association favorise la concertation avec les
              professionnels concernés, dans le respect de la volonté, des
              droits et de la confidentialité des personnes accueillies.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
