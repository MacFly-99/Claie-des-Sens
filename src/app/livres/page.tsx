import { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Les Livres",
  description:
    "Découvrez les ouvrages écrits par Claie Aventur. Des livres pour prolonger le cheminement, nourrir votre voyage intérieur et transmettre des clés de compréhension.",
  alternates: {
    canonical: "/livres",
  },
};

export default function Livres() {
  // Liste des livres basée sur l'ordre demandé
  const livres = [
    {
      titre: "L'infanticide ratée",
      fichier: "l-infanticide-rate.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Une plongée bouleversante dans les méandres de l'âme humaine.",
    },
    {
      titre: "Journal d'une mère",
      fichier: "journal-d-une-mere.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Un témoignage poignant sur la maternité, ses joies et ses épreuves.",
    },
    {
      titre: "Mon combat",
      fichier: "mon-combat.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Le récit d'un cheminement personnel vers la liberté et la guérison.",
    },
    {
      titre: "Feminessences",
      fichier: "feminessences.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Un recueil poétique et intime sur l'essence de la féminité.",
    },
    {
      titre: "Au-delà de moi",
      fichier: "au-dela-de-moi.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Une réflexion profonde sur le dépassement de soi et la quête de sens.",
    },
    {
      titre: "Souffle de vie",
      fichier: "souffle-de-vie.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Des mots pour inspirer, respirer et retrouver l'énergie vitale.",
    },
    {
      titre: "Un pas à la fois",
      fichier: "un-pas-a-la-fois.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Une invitation à avancer à son propre rythme sur le chemin de la vie.",
    },
    {
      titre: "À l'aube de mon cœur",
      fichier: "a-l-aube-de-mon-coeur.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description:
        "Un voyage au cœur des émotions et de la reconstruction de soi.",
    },
    {
      titre: "De feu, de flamme, femme",
      fichier: "de-feu-de-flamme-femme.webp",
      amazonUrl: "#", // TODO: Remplacer par l'URL Amazon du livre
      description: "Un hommage à la force et à la résilience des femmes.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-fond">
      {/* SECTION HERO */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-violet/5 border-b border-violet/10">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb items={[{ label: "Les Livres" }]} />
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-heading tracking-tight text-texte mb-6">
              Les écrits de <span className="text-dore italic">Claie</span>
            </h1>
            <p className="text-lg leading-8 text-texte-doux max-w-2xl mx-auto">
              Au fil des années, Claie Aventur a posé des mots sur des maux, des
              chemins de guérison et des éclats de vie. Découvrez ses ouvrages,
              autant de ponts tendus vers l&apos;autre.
            </p>
          </div>
        </div>
      </section>

      {/* GRILLE DES LIVRES */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {livres.map((livre) => (
              <div
                key={livre.fichier}
                className="group flex flex-col bg-white rounded-sm overflow-hidden border border-sauge-clair/40 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Couverture du livre */}
                <div className="relative aspect-2/3 w-full overflow-hidden bg-sauge-clair/20">
                  <Image
                    src={`/images/livres/${livre.fichier}`}
                    alt={`Couverture du livre ${livre.titre}`}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Voile sombre au survol pour faire ressortir le bouton */}
                  <div className="absolute inset-0 bg-texte/0 group-hover:bg-texte/10 transition-colors duration-300"></div>
                </div>

                {/* Détails du livre */}
                <div className="p-6 flex flex-col grow">
                  <h2 className="text-xl font-heading text-texte mb-2 group-hover:text-violet transition-colors">
                    {livre.titre}
                  </h2>
                  <p className="text-sm text-texte-doux mb-6 grow">
                    {livre.description}
                  </p>

                  {/* Bouton Amazon */}
                  <a
                    href={livre.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-4 py-3 bg-fond border border-dore/30 text-dore-fonce text-sm font-medium rounded-sm hover:bg-dore hover:text-white transition-colors"
                  >
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Acheter sur Amazon
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION RETOUR / CTA */}
      <section className="py-16 px-6 lg:px-8 bg-violet text-fond text-center border-t border-violet-clair/20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-heading mb-4 text-white">
            Envie d&apos;aller plus loin ?
          </h2>
          <p className="text-fond/80 mb-8">
            La lecture est un merveilleux premier pas. Si vous souhaitez être
            accompagné(e) dans votre propre cheminement, je vous accueille avec
            bienveillance.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-dore text-texte font-medium rounded-sm hover:bg-dore-fonce transition-colors"
          >
            Prendre contact
          </Link>
        </div>
      </section>
    </div>
  );
}
