import { Metadata } from "next";
import Button from "@/components/ui/Button";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Mots de la Présidente",
  description:
    "Découvrez le parcours, la philosophie et l'engagement de l'association Claie des Sens. Un accompagnement humain et global.",
  alternates: {
    canonical: "/mots-de-la-presidente",
  },
};

export default function DecouvrirClaie() {
  const citation = "DEMAIN, IL SERA TROP TARD POUR VIVRE AUJOURD'HUI !";
  const words = citation.split(" ");
  const assoConnectLink =
    "https://claie-des-sens.assoconnect.com/collect/description/780268-f-adhesion-annuelle";

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION HERO avec la citation */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-fond text-center">
        <div className="mx-auto max-w-4xl">
          {/* Fil d'Ariane (aligné à gauche) */}
          <div className="text-left">
            <Breadcrumb items={[{ label: "Mots de la Présidente" }]} />
          </div>

          <h1 className="text-5xl font-heading tracking-tight text-texte sm:text-6xl mb-10">
            Quelques mots de la{" "}
            <span className="text-dore italic">Présidente</span>
          </h1>

          {/* LA CITATION AVEC EFFET DE GROSSISSEMENT PROGRESSIF PAR MOT */}
          <div className="bg-[#F8F3E9] border border-dore/30 py-8 px-4 md:px-12 rounded-sm mb-12 inline-block transform -rotate-1 shadow-sm max-w-full w-full">
            <p className="font-heading text-dore-fonce uppercase tracking-widest font-semibold flex flex-wrap justify-center items-center gap-x-3 gap-y-2 leading-tight">
              {words.map((word, index) => (
                <span
                  key={index}
                  style={{
                    fontSize: `${1.2 + index * 0.22}rem`,
                    display: "inline-block",
                  }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          <p className="text-lg leading-8 text-texte-doux max-w-2xl mx-auto mb-10">
            Fondatrice de l&apos;association Claie des Sens, nous vous
            accompagnons sur le chemin de la reconstruction et de la reconnexion
            à vous-même.
          </p>

          {/* BOUTONS ADHESION */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/contact"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Prendre contact
            </Button>
            <Button
              href={assoConnectLink}
              variant="primary"
              className="w-full sm:w-auto bg-sauge hover:bg-sauge-clair text-texte flex items-center justify-center gap-2 border border-sauge-clair"
            >
              Adhérer à l&apos;association
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION BIOGRAPHIE */}
      <section className="py-16 px-6 lg:px-8 bg-white/50 border-y border-sauge-clair/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image entre_nous.webp */}
          <div className="relative aspect-4/5 rounded-sm overflow-hidden shadow-lg border border-sauge-clair/50">
            <Image
              src="/images/entre_nous.webp"
              alt="Claie et l'association Claie des Sens"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Texte de présentation */}
          <div className="space-y-6 text-texte-doux leading-relaxed text-lg">
            <h2 className="text-3xl font-heading text-violet mb-6">
              Notre parcours, notre vocation
            </h2>

            <p className="font-medium text-texte">
              Je m&apos;appelle Claie AVENTUR, avec l&apos;association Claie des
              Sens, j&apos;ai imaginé un lieu qui donne de l&apos;énergie et
              aide le corps, le cœur et l&apos;esprit à sortir des situations
              difficiles, dans le Valromey.
            </p>
            <p>
              Engagée au sein de l&apos;humanité depuis plus de vingt ans,
              j&apos;ai donné naissance à une structure qui reflétait
              l&apos;aide dont j&apos;avais besoin à des moments graves,
              traversant des situations fragiles au cours de mon existence.
            </p>
            <p>
              Mes écrits partagent en toute simplicité les traumatismes
              d&apos;une naissance bousculée, les maltraitances infantiles, les
              violences conjugales mais aussi la force de se choisir et de
              croire en des jours meilleurs après des ruptures de vies
              violentes.
            </p>
            <p>
              En considérant mon état psychologique, émotionnel, financier et
              social j&apos;ai fait naître ce qui pourrait faire la différence
              au sein de l&apos;humanité.
            </p>
            <p>
              Une structure prenant en considération l&apos;humain dans sa
              globalité pour lui venir en aide.
            </p>
            <p>
              De l&apos;année 2013 à aujourd&apos;hui nous prenions en charge
              des femmes victimes de violences.
            </p>
            <p>
              Ayant évolué et grandi mon regard au sein de notre société,
              j&apos;ai alors décidé de mettre à profit mes expériences, mes
              connaissances, mon professionnalisme et mes atouts pour
              restructurer et faire bénéficier à un plus large public nos
              actions d&apos;aide.
            </p>
            <p>
              En rassemblant des approches complémentaires pour offrir un espace
              sécurisant, où l&apos;écoute et la bienveillance sont au cœur de
              chaque rencontre.
            </p>
          </div>
        </div>
      </section>

      {/* LE CHEMIN */}
      <section className="py-24 px-6 lg:px-8 bg-fond">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 text-texte-doux leading-relaxed text-lg text-center md:text-left">
            <p>
              Aujourd&apos;hui, je peux affirmer que si un accompagnement, une
              prise en charge sont élaborés avec finesse et discernement, le
              chemin de la liberté s&apos;ouvre à celui/celle qui
              n&apos;attendait qu&apos;une main tendue pour retrouver le sens à
              la vie loin des fracas l&apos;ayant figé, blessé, stoppé dans son
              élan de vie. Rien n&apos;a compté autant que le travail que
              j&apos;ai décidé d&apos;entreprendre sur moi-même pour comprendre
              et dessiner la prise en charge de chacun au sein de
              l&apos;association. Pas un travail de surface. Une descente dans
              ce qui existe et mérite d&apos;être reconnu et respecter pour
              s&apos;en libérer, là où les blessures sont enfouies. J&apos;ai
              appris à les regarder, à les comprendre, à les défaire, à les
              accepter.
            </p>

            <p className="font-heading text-2xl italic text-violet py-6 border-y border-violet/10 my-8">
              De ce chemin est née une conviction simple : nous avons toujours
              le choix. Guérir ou subir. Vivre sa vie pour de bon ou la
              supporter. Se rencontrer enfin ou continuer à se fuir.
            </p>

            <p className="font-semibold text-texte text-xl mt-10 text-center italic">
              On ne traverse plus la vie en la subissant. On la choisit. On
              l&apos;habite. On la vit, pleinement.
            </p>

            <p>
              Cette évidence ne m&apos;a plus quittée. Pour exister vraiment, il
              faut apprendre à se connaître, à s&apos;accueillir, à
              s&apos;accepter tel que l&apos;on est.
            </p>

            <p>
              Se connaître, c&apos;est aussi reconnaître ce qui nous met en
              mouvement, honorer ses valeurs, rester fidèle à ce qui donne du
              sens à notre existence. Quand on arrête de lutter contre ce que
              l&apos;on a vécu, quelque chose s&apos;ouvre. Une porte discrète,
              mais réelle.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION PHILOSOPHIE */}
      <section className="py-24 px-6 lg:px-8 bg-violet/5 border-y border-violet/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading text-violet mb-4">
              Notre philosophie d&apos;accompagnement
            </h2>
            <p className="text-texte-doux max-w-2xl mx-auto">
              Parce que chaque histoire est unique, l&apos;accompagnement se
              doit d&apos;être global, profond et profondément humain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-sm shadow-sm border border-violet/5">
              <div className="w-12 h-12 bg-violet/10 text-violet rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-heading text-texte mb-3">
                L&apos;humain au centre
              </h3>
              <p className="text-sm text-texte-doux leading-relaxed">
                Les outils et les méthodes ne dirigent pas. La personne reste
                toujours au centre de l&apos;accompagnement, avec son rythme, sa
                sensibilité et ses besoins propres.
              </p>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-sm border border-sauge-clair/40">
              <div className="w-12 h-12 bg-sauge-clair text-texte rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-heading text-texte mb-3">
                La bienveillance
              </h3>
              <p className="text-sm text-texte-doux leading-relaxed">
                Créer un espace assez juste, assez sûr et assez conscient pour
                que vous puissiez vous déposer, être écouté et retrouver votre
                capacité de choisir.
              </p>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-sm border border-dore/10">
              <div className="w-12 h-12 bg-dore/10 text-dore-fonce rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-heading text-texte mb-3">
                La transmission
              </h3>
              <p className="text-sm text-texte-doux leading-relaxed">
                À travers les ateliers, les groupes de parole et les écrits,
                nous souhaitons transmettre des clés de compréhension et des
                espaces de liberté.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* L'INVITATION AU VOYAGE */}
      <section className="py-24 px-6 lg:px-8 bg-fond">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-heading text-violet mb-8 text-center md:text-left">
            Et si aujourd&apos;hui était le commencement ?
          </h2>

          <div className="text-texte-doux leading-relaxed space-y-6 text-lg">
            <p>
              Chaque parcours est unique. Nous serons à vos côtés pour vivre :
            </p>

            <ul className="space-y-4 list-none pl-0">
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-dore rounded-full"></span>
                <strong className="text-texte">Atelier de relaxation :</strong>{" "}
                relâcher les tensions, s&apos;accorder une pause douce, revenir
                à soi.
              </li>
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-dore rounded-full"></span>
                <strong className="text-texte">Suivi personnalisé :</strong> un
                accompagnement sur mesure pour traverser une étape de vie,
                retrouver de l&apos;élan et en faire un point de départ.
              </li>
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-dore rounded-full"></span>
                <strong className="text-texte">
                  Stage - Groupe de parole :
                </strong>{" "}
                des temps de partage, entre adultes ou en famille, un espace où
                relâcher les tensions pour retrouver son souffle.
                (Proche-aidant, burn-out,...)
              </li>
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-dore rounded-full"></span>
                <strong className="text-texte">Sorties culturelles</strong>
              </li>
            </ul>

            <div className="pt-4 space-y-2">
              <p className="font-semibold text-texte text-xl">
                Tout commence par un premier pas.
              </p>
              <p>
                Enfants, parents, curieux et cœurs fatigués : Ici, il y a une
                place pour chacun.
              </p>
            </div>
          </div>

          {/* La belle phrase d'accroche finale */}
          <div className="mt-16 bg-white/50 border border-sauge-clair/40 p-8 md:p-12 rounded-sm text-center">
            <p className="font-heading text-2xl md:text-3xl italic text-texte leading-relaxed max-w-2xl mx-auto">
              Un espace où l&apos;on peut se transformer, se révéler et prendre
              pleinement sa place dans sa propre existence.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION APPEL À L'ACTION */}
      <section className="py-20 px-6 lg:px-8 bg-violet text-fond text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-heading mb-6 text-white">
            Envie d&apos;échanger ?
          </h2>
          <p className="text-fond/80 leading-relaxed mb-10 max-w-xl mx-auto">
            Chaque chemin est unique. Si vous ressentez le besoin d&apos;être
            accompagné(e) ou si vous avez des questions, n&apos;hésitez pas à
            nous contacter directement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/contact"
              variant="primary"
              className="bg-dore hover:bg-dore-fonce text-white w-full sm:w-auto"
            >
              Nous contacter
            </Button>
            <Button
              href="/livres"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-violet w-full sm:w-auto"
            >
              Découvrir mes livres
            </Button>
            {/* BOUTON ADHÉSION */}
            <Button
              href={assoConnectLink}
              variant="primary"
              className="w-full sm:w-auto bg-sauge hover:bg-sauge-clair text-texte"
            >
              Adhérer à l&apos;association
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
