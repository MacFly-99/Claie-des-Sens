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
          {/* Objet */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-4">
              Objet et modalités d&apos;accès
            </h2>
            <p className="text-texte-doux leading-relaxed">
              L&apos;association propose, sur inscription ou rendez-vous, des
              actions de soutien, d&apos;expression, de reconstruction et
              d&apos;accompagnement vers l&apos;autonomie à destination de
              personnes confrontées à des situations de vulnérabilité ou à des
              ruptures de vie. Les participations indiquées sont des
              propositions : elles ne constituent pas les tarifs déjà appliqués
              par l&apos;association.
            </p>
          </div>

          {/* Tableau */}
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

          {/* Modalités */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6">
              Modalités sociales et financières
            </h2>
            <ul className="list-disc pl-6 space-y-4 text-texte-doux leading-relaxed">
              <li>
                Le tarif solidaire est proposé après échange avec le
                bénéficiaire, selon ses ressources et sa situation ; les
                justificatifs demandés, le cas échéant, seront proportionnés.
              </li>
              <li>
                La gratuité totale ou partielle est possible dans la limite des
                dons, subventions et autres financements effectivement
                disponibles. Elle ne constitue pas un droit automatique.
              </li>
              <li>
                Les montants sont des participations aux frais des activités de
                l&apos;association. Ils ne préjugent pas de leur qualification
                fiscale ou de l&apos;application éventuelle de la TVA.
              </li>
              <li>
                Les interventions avec hébergement, restauration, déplacement ou
                matériel particulier feront l&apos;objet d&apos;un budget
                détaillé et d&apos;une tarification distincte avant toute mise
                en œuvre.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
