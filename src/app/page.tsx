import Button from "@/components/ui/Button";

export default function Home() {
  // Données structurées JSON-LD pour le SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Claie des Sens",
    url: "https://www.claiedessens.com",
    logo: "https://www.claiedessens.com/logo.png", // TODO: Remplacer par l'URL réelle du logo
    description:
      "Association dédiée à l&apos;accompagnement, à la guidance et à la transmission. Un espace pour se reconnecter à soi.",
    founder: {
      "@type": "Person",
      name: "Claie Aventur",
    },
    sameAs: [
      // TODO: Ajouter les liens LinkedIn, Facebook et Amazon quand le client les aura fournis
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col min-h-screen">
        {/* SECTION HERO */}
        <section className="relative px-6 pt-24 pb-20 lg:px-8 grow flex items-center justify-center bg-fond">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-5xl font-heading tracking-tight text-texte sm:text-7xl mb-8 leading-tight">
              L&apos;Univers <br className="hidden sm:block" />
              <span className="text-dore italic">Claie des Sens</span>
            </h1>
            <p className="text-lg leading-8 text-texte-doux mb-12 max-w-2xl mx-auto font-medium">
              Accueillir. Accompagner. Transmettre.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Bouton passé en violet (variant secondary) */}
              <Button
                href="/decouvrir-claie"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Découvrir Claie
              </Button>
              <Button
                href="/contact"
                variant="outline"
                className="w-full sm:w-auto"
              >
                Prendre contact
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION INTRODUCTION */}
        <section className="py-20 px-6 lg:px-8 bg-white/50 border-y border-sauge-clair/30">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6 text-lg text-texte-doux leading-relaxed">
              <p>
                <strong className="font-semibold text-texte">
                  Depuis 2013, l&apos;association CLAIE DES SENS
                </strong>{" "}
                accompagne celles et ceux qui traversent les blessures, les
                traumatismes, les violences, l&apos;épuisement ou les grandes
                ruptures de vie.
              </p>
              <p>
                Un espace pour se déposer, être écouté, se reconstruire et
                retrouver le chemin de son autonomie.
              </p>
              <p>
                À travers les soins psycho-corporels, les ateliers créatifs, les
                groupes de parole et les séjours de reconstruction, nous plaçons
                l&apos;humain au cœur de chaque accompagnement.
              </p>
              <p className="font-heading text-2xl italic text-violet mt-8 text-center">
                Accueillir. Accompagner. Transmettre.
                <br />
                Pour permettre à chacun de retrouver sa place et la liberté
                d&apos;être.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION LE CHEMINEMENT (5 ÉTAPES) */}
        <section className="py-24 px-6 lg:px-8 bg-fond">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-heading text-violet mb-6">
                Notre cheminement
              </h2>
              <p className="text-texte-doux leading-relaxed max-w-3xl mx-auto">
                Notre histoire fait partie de nous. Nos relations, notre
                éducation, nos expériences, nos blessures, nos réussites,
                parfois nos héritages familiaux, tout cela a modelé notre façon
                d&apos;aimer, de nous protéger, de nous adapter, de prendre
                notre place.
                <br />
                <br />
                <strong className="text-texte">
                  Mais ce qui nous a construit ne doit pas forcément décider de
                  la suite.
                </strong>
                <br />
                Chez CLAIE DES SENS, les accompagnements proposent
                d&apos;avancer par étapes, chacune à son rythme.
              </p>
            </div>

            <div className="space-y-12">
              {/* Étape 1 */}
              <div className="border-l-2 border-violet pl-6 py-2">
                <h3 className="text-2xl font-heading text-violet italic mb-4">
                  SE RENCONTRER
                </h3>
                <p className="text-texte-doux leading-relaxed">
                  Prenez le temps de regarder ce qui est là, aujourd&apos;hui,
                  sans détour. Reconnaissez vos émotions, vos besoins, vos
                  valeurs, vos limites, vos façons de fonctionner. Et aussi les
                  répétitions qui, parfois, continuent de jouer leur partition
                  dans votre vie. Se rencontrer d&apos;abord, avant de vouloir
                  se transformer.
                </p>
              </div>

              {/* Étape 2 */}
              <div className="border-l-2 border-violet pl-6 py-2">
                <h3 className="text-2xl font-heading text-violet italic mb-4">
                  SE LIBÉRER
                </h3>
                <div className="text-texte-doux leading-relaxed space-y-2">
                  <p>
                    Accueillir ce qui demande à être entendu, traversé ou remis
                    en mouvement.
                  </p>
                  <p>Certaines expériences laissent des traces.</p>
                  <p>
                    Certaines protections qui nous ont autrefois permis
                    d&apos;avancer peuvent finir par nous empêcher de vivre
                    pleinement.
                  </p>
                  <p>Se libérer ne signifie pas effacer son histoire.</p>
                  <p>
                    Cela signifie ne plus lui laisser décider seule de notre
                    présent.
                  </p>
                </div>
              </div>

              {/* Étape 3 */}
              <div className="border-l-2 border-violet pl-6 py-2">
                <h3 className="text-2xl font-heading text-violet italic mb-4">
                  SE POSITIONNER
                </h3>
                <div className="text-texte-doux leading-relaxed space-y-2">
                  <p>Retrouver sa parole.</p>
                  <p>Reconnaître ses limites.</p>
                  <p>Faire des choix plus conscients.</p>
                  <p>
                    Apprendre à être en relation sans s&apos;abandonner
                    soi-même.
                  </p>
                  <p>
                    Prendre sa place ne signifie pas prendre celle de
                    quelqu&apos;un d&apos;autre.
                  </p>
                  <p>Cela signifie cesser de quitter la sienne.</p>
                </div>
              </div>

              {/* Étape 4 */}
              <div className="border-l-2 border-violet pl-6 py-2">
                <h3 className="text-2xl font-heading text-violet italic mb-4">
                  INCARNER
                </h3>
                <div className="text-texte-doux leading-relaxed space-y-2">
                  <p>
                    Une transformation prend tout son sens lorsqu&apos;elle
                    commence à exister dans la vie quotidienne.
                  </p>
                  <p>
                    Dans nos relations.
                    <br />
                    Notre couple.
                    <br />
                    Notre famille.
                    <br />
                    Notre travail.
                    <br />
                    Notre rapport au corps.
                    <br />
                    Nos décisions.
                    <br />
                    Nos projets.
                    <br />
                    Notre manière d&apos;aimer et d&apos;être aimé.
                  </p>
                  <p>
                    Comprendre est une étape. Vivre autrement en est une autre.
                  </p>
                </div>
              </div>

              {/* Étape 5 */}
              <div className="border-l-2 border-violet pl-6 py-2">
                <h3 className="text-2xl font-heading text-violet italic mb-4">
                  CRÉER
                </h3>
                <p className="text-texte-doux leading-relaxed">
                  Un jour, la question change. On ne se demande plus seulement
                  ce dont on doit se libérer, mais ce qu&apos;on a envie de
                  vivre. La joie, le désir, la créativité, l&apos;amour, les
                  projets, l&apos;audace, le plaisir, l&apos;émerveillement :
                  tout cela compte aussi sur notre chemin. La vie n&apos;est pas
                  qu&apos;un lieu où réparer ce qui a été blessé. Elle est aussi
                  un espace à créer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION L&apos;APPROCHE */}
        <section className="py-24 px-6 lg:px-8 bg-violet/5 border-y border-violet/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading text-violet mb-8 text-center md:text-left">
              UNE APPROCHE GLOBALE ET HUMAINE
            </h2>
            <div className="text-texte-doux leading-relaxed space-y-4 text-lg">
              <p>
                Chacun arrive avec son histoire, son rythme, ses besoins, sa
                sensibilité. Il n&apos;y a pas de chemin identique pour tous.
              </p>
              <p>
                Mon accompagnement s&apos;appuie sur plusieurs dimensions,
                choisies selon la personne et ce qu&apos;elle traverse :
              </p>
              <p>
                L&apos;écoute et la parole, la conscience émotionnelle et
                corporelle, la relation, la pleine conscience, les pratiques
                énergétiques quand elles ont leur place, les temps
                d&apos;intégration, les expériences individuelles et
                collectives, et la dimension spirituelle pour qui souhaite
                l&apos;explorer.
              </p>
              <p className="font-semibold text-texte mt-6">
                L&apos;outil ne dirige pas. La personne reste au centre.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION L&apos;ENGAGEMENT */}
        <section className="py-24 px-6 lg:px-8 bg-fond">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading text-texte mb-8 text-center md:text-left">
              MA PRÉSENCE, MON ENGAGEMENT
            </h2>
            <div className="text-texte-doux leading-relaxed space-y-6 text-lg">
              <p>
                Je ne veux plus réduire mon accompagnement à une liste de
                méthodes ou à mon propre parcours. Ce que mon chemin m&apos;a
                appris tient en une phrase :{" "}
                <strong className="text-texte">
                  on peut reconnaître son histoire sans rester enfermé dedans.
                </strong>
              </p>

              <p>
                J&apos;accompagne les femmes et les hommes dans ces passages où
                quelque chose demande à être rencontré, compris, libéré, ou
                simplement choisi autrement. Mon engagement repose sur quelques
                principes simples : présence, discernement, responsabilité,
                respect, conscience, liberté.
              </p>

              <p>
                Je ne suis pas là pour décider à votre place, ni pour vous dire
                qui devenir. Je suis là pour tenir un espace assez juste, assez
                sûr, assez conscient, pour que vous puissiez entendre ce qui
                vous appartient vraiment, retrouver votre capacité de choisir et
                reprendre votre place dans votre propre vie.
              </p>

              <p>
                Car il arrive un moment où comprendre ne suffit plus. Il
                s&apos;agit alors d&apos;autre chose.
              </p>

              <p>Il s&apos;agit de décider :</p>

              <blockquote className="border-l-4 border-violet pl-6 py-2 my-8 italic font-heading text-2xl text-texte">
                « Qu&apos;est-ce que je choisis maintenant de faire de mon
                existence ? »
              </blockquote>

              <p>
                Cette question, posée une fois pour toutes, marque le point de
                départ d&apos;une autre manière de vivre. On ne se contente plus
                de guérir son histoire, de réparer les blessures du passé. On
                entre dans une démarche plus ambitieuse, plus créative : celle
                de bâtir, jour après jour, une existence qui nous ressemble.
              </p>

              <p>
                <strong className="text-texte">
                  Guérir, c&apos;est nécessaire. Mais créer, c&apos;est autre
                  chose.
                </strong>
              </p>

              <p>
                C&apos;est passer de la réparation à la construction, de la
                réponse aux blessures à l&apos;invention d&apos;un chemin. On
                cesse d&apos;être défini par ce qui nous a été fait pour devenir
                l&apos;auteur de ce que nous faisons.
              </p>

              <p>
                Cette décision n&apos;est pas un acte isolé. Elle se répète à
                chaque choix, à chaque renoncement, à chaque petite victoire.
                Elle demande du courage, car elle nous confronte à notre
                liberté. Mais elle ouvre aussi un espace immense : celui où
                l&apos;on ne subit plus, où l&apos;on choisit.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION APPEL À L'ACTION - Les Livres de Claie */}
        <section className="py-20 px-6 lg:px-8 bg-violet text-fond text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-heading mb-6 text-white">
              Les écrits de Claie
            </h2>
            <p className="text-fond/80 leading-relaxed mb-10 max-w-xl mx-auto">
              Découvrez les ouvrages de Claie Aventur, des témoignages et des
              réflexions pour prolonger le cheminement et nourrir votre propre
              voyage intérieur.
            </p>
            <Button
              href="/livres"
              variant="primary"
              className="bg-dore hover:bg-dore-fonce text-texte"
            >
              Découvrir ses livres
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
