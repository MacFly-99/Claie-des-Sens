import { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Modalités d'accueil",
  description:
    "Découvrez le cadre de l'accompagnement de l'association Claie des Sens : à qui s'adresse l'accueil, les étapes du parcours, les conditions et la description de l'établissement.",
  alternates: {
    canonical: "/modalites-accueil",
  },
};

export default function ModalitesAccueil() {
  return (
    <div className="flex flex-col min-h-screen bg-fond">
      {/* SECTION HERO */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-violet/5 border-b border-violet/10">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={[{ label: "Modalités d'accueil" }]} />
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-heading tracking-tight text-texte mb-6">
              Modalités d&apos;accueil et d&apos;accompagnement
            </h1>
            <p className="text-lg leading-8 text-texte-doux max-w-2xl mx-auto italic">
              Un lieu pour se reconstruire, retrouver ses repères et avancer
              vers son autonomie.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENU */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Section 1 */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              À qui s&apos;adresse l&apos;accueil ?
            </h2>
            <div className="space-y-4 text-texte-doux leading-relaxed">
              <p>
                L&apos;accompagnement global de l&apos;être humain, la
                reconstruction, la résilience, le rétablissement, la
                transmission et le retour à l&apos;autonomie.
              </p>
              <p>
                <strong className="text-texte">
                  L&apos;ESPACE CLAIE DES SENS
                </strong>{" "}
                accueille des enfants, adolescents et adultes confrontés à des
                situations diverses : violences, traumatismes, épuisement,
                isolement, ruptures de vie, perte de repères ou difficultés
                relationnelles.
              </p>
              <p>
                L&apos;accompagnement tient compte de l&apos;histoire de la
                personne, de ses environnements directs et indirects, de ses
                attentes et de ses ressources. Aucun parcours ne se construit à
                l&apos;identique.
              </p>

              <h3 className="text-xl font-heading text-texte mt-8 mb-3">
                Premier contact et entretien préalable
              </h3>
              <p>
                La demande peut être formulée par la personne concernée ou, avec
                son accord et selon sa situation, par un proche ou un
                professionnel. Un premier échange permet de comprendre le besoin
                exprimé et d&apos;expliquer le cadre de l&apos;accueil.
              </p>

              <h3 className="text-xl font-heading text-texte mt-8 mb-3">
                Apprécier si le lieu et le parcours sont adaptés
              </h3>
              <p>
                Avant toute proposition d&apos;accompagnement ou de séjour, un
                entretien examine les attentes, la situation globale, les
                éventuelles vulnérabilités, les besoins de soutien extérieur et
                les conditions nécessaires à un accueil sécurisant.
              </p>
              <p>
                Cette étape permet de définir ensemble si l&apos;accompagnement
                proposé est approprié, ou si une orientation vers un service
                médical, psychologique, social ou de protection est nécessaire.
              </p>
              <p className="font-semibold text-texte">
                L&apos;admission n&apos;est pas automatique : elle suppose une
                adéquation entre les besoins, les moyens du lieu et le
                consentement de la personne.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              Les étapes de l&apos;accompagnement
            </h2>
            <div className="space-y-6 text-texte-doux leading-relaxed">
              <div>
                <h3 className="text-xl font-heading text-texte mb-2">
                  1. Accueillir et comprendre
                </h3>
                <p>
                  Prendre le temps de se rencontrer, d&apos;identifier les
                  attentes et d&apos;établir des objectifs accessibles. La
                  personne participe aux décisions qui la concernent, à son
                  rythme.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-heading text-texte mb-2">
                  2. Expérimenter et retrouver des ressources
                </h3>
                <p className="mb-2">
                  Selon les besoins et les choix de chacun, le parcours peut
                  associer :
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Des entretiens individualisés et des espaces de parole ou de
                    transmission.
                  </li>
                  <li>
                    Des approches psycho-corporelles non médicamenteuses et des
                    temps de relaxation.
                  </li>
                  <li>
                    Des activités d&apos;expression créative, des pratiques
                    manuelles et des temps en lien avec la nature, lorsque cela
                    est adapté.
                  </li>
                  <li>
                    Des repères et expériences du quotidien favorisant la
                    confiance et l&apos;autonomie.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-heading text-texte mb-2">
                  3. Intégrer et préparer la suite
                </h3>
                <p>
                  Des points d&apos;étape permettent d&apos;identifier ce qui
                  évolue et les ajustements nécessaires. La fin du parcours est
                  préparée avec la personne, en renforçant les ressources et les
                  relais utiles à sa vie quotidienne.
                </p>
                <p className="mt-2 italic">
                  La parole, le silence, le repos ou le refus d&apos;une
                  activité sont respectés. Le but n&apos;est pas d&apos;imposer
                  un rythme, mais de soutenir un mouvement de vie responsable et
                  choisi.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              Conditions et engagements
            </h2>
            <div className="space-y-6 text-texte-doux leading-relaxed">
              <div>
                <h3 className="text-xl font-heading text-texte mb-2">
                  Des modalités définies avant l&apos;accueil
                </h3>
                <p>
                  La forme de l&apos;accompagnement (rendez-vous, ateliers ou
                  séjour lorsqu&apos;il est adapté), sa durée, sa fréquence, son
                  organisation et ses conditions financières sont précisées avec
                  la personne avant tout engagement. Aucun tarif ou séjour type
                  n&apos;est présumé dans ce livret.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-heading text-texte mb-2">
                  Un cadre de confiance et de protection
                </h3>
                <p>
                  L&apos;accueil repose sur le respect de la dignité, de la
                  singularité, du consentement et de la confidentialité, dans
                  les limites prévues par la loi et les obligations de
                  protection. Pour les mineurs, les autorisations et modalités
                  de responsabilité sont définies avec les représentants légaux
                  selon les règles applicables.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-heading text-texte mb-2">
                  La place de chacun
                </h3>
                <p>
                  La personne accueillie reste actrice de son parcours. Les
                  professionnels et intervenants précisent leur rôle et leurs
                  limites. Les approches proposées ne remplacent ni les soins
                  médicaux ou psychologiques nécessaires, ni
                  l&apos;accompagnement social spécialisé.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-heading text-texte mb-2">
                  Après l&apos;accompagnement
                </h3>
                <p>
                  La clôture du parcours vise à soutenir la continuité des
                  ressources acquises et, si cela est utile et accepté, à
                  identifier les relais extérieurs. Un échange de suivi peut
                  être proposé selon les besoins et les possibilités.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-sauge-clair/40">
            <h2 className="text-2xl font-heading text-violet mb-6 border-b border-violet/10 pb-4">
              L&apos;établissement et ses espaces
            </h2>
            <div className="text-texte-doux leading-relaxed">
              <p className="mb-4">
                5 chambres (2 individuelles et 3 familiales, pour une capacité
                d&apos;accueil annoncée de 12 personnes) ; un espace commun de
                détente et de restauration (110 m²) ; une salle d&apos;arts
                créatifs (90 m²) ; un espace de relaxation, de soins naturels et
                de parole (50 m²). La balnéothérapie réunit sauna, hammam et
                douche massante. L&apos;environnement naturel invite à la marche
                et au ressourcement ; un jardin extérieur sécurisé est prévu
                parmi les aménagements futurs.
              </p>
            </div>
          </div>

          {/* Bouton de téléchargement PDF (optionnel) */}
          <div className="text-center pt-8">
            <a
              href="/documents/livret-d_accueil.pdf" // TODO: Placer le fichier PDF dans le dossier public/documents/
              download
              className="inline-flex items-center justify-center px-6 py-3 bg-violet text-white font-medium rounded-sm hover:bg-violet-clair transition-colors"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Télécharger le livret (PDF)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
