import { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Grille tarifaire",
  description:
    "Consultez la grille tarifaire prévisionnelle des activités de l'association Claie des Sens pour l'année 2027.",
  alternates: {
    canonical: "/grille-tarifaire",
  },
};

export default function GrilleTarifaire() {
  const tarifs = [
    {
      activite: "Entretien d'accueil et orientation (30-45 min)",
      reference: "Gratuit",
      solidaire: "Gratuit",
    },
    {
      activite: "Accompagnement individuel (60-90 min)",
      reference: "50 €",
      solidaire: "15 à 30 €",
    },
    {
      activite: "Accompagnement couple / famille (75–90 min)",
      reference: "70 €",
      solidaire: "25 à 45 €",
    },
    {
      activite: "Cercle de parole ou atelier collectif (2 h)",
      reference: "20 €",
      solidaire: "5 à 10 €",
    },
    {
      activite: "Atelier d'expression créative (2–3 h)",
      reference: "25 €",
      solidaire: "5 à 15 €",
    },
    {
      activite: "Atelier thématique pour proches aidants (demi-journée)",
      reference: "30 €",
      solidaire: "10 à 20 €",
    },
    {
      activite: "Journée collective d'accompagnement (hors repas)",
      reference: "70 €",
      solidaire: "20 à 40 €",
    },
    {
      activite: "Stage collectif de deux jours (hors hébergement)",
      reference: "130 €",
      solidaire: "40 à 80 €",
    },
    {
      activite: "Rencontre ou atelier en ligne (1 h 30–2 h)",
      reference: "30 €",
      solidaire: "10 à 20 €",
    },
    {
      activite: "Conférence de sensibilisation associative",
      reference: "Selon convention",
      solidaire: "Gratuité possible",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-fond">
      {/* SECTION HERO */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-violet/5 border-b border-violet/10">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={[{ label: "Grille tarifaire" }]} />
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-heading tracking-tight text-texte mb-6">
              Grille tarifaire prévisionnelle{" "}
              <span className="text-violet italic">2027</span>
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

          {/* Tableau des tarifs */}
          <div className="bg-white rounded-sm shadow-sm border border-sauge-clair/40 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-texte-doux">
                <thead className="bg-violet text-white uppercase font-heading tracking-wider">
                  <tr>
                    <th scope="col" className="px-6 py-4">
                      Activité / durée indicative
                    </th>
                    <th scope="col" className="px-6 py-4 text-center">
                      Participation de référence
                    </th>
                    <th scope="col" className="px-6 py-4 text-center">
                      Participation solidaire
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sauge-clair/30">
                  {tarifs.map((item, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-white" : "bg-fond/50"}
                    >
                      <td className="px-6 py-4 font-medium text-texte">
                        {item.activite}
                      </td>
                      <td className="px-6 py-4 text-center text-violet font-semibold">
                        {item.reference}
                      </td>
                      <td className="px-6 py-4 text-center text-dore-fonce font-semibold">
                        {item.solidaire}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
