import Button from "@/components/ui/Button";
import Image from "next/image";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Claie des Sens",
    url: "https://www.claiedessens.com",
    logo: "https://www.claiedessens.com/logo.png",
    description:
      "Association dédiée à l'accompagnement, à la guidance et à la transmission. Un espace pour se reconnecter à soi.",
    founder: {
      "@type": "Person",
      name: "Claie Aventur",
    },
    sameAs: [
      "https://www.linkedin.com/in/claiedessens",
      "https://www.instagram.com/claiedessens?cnvx=MWk5OWtpdjZoN3FhZA%3D%3D&utm_source=qr",
      "https://www.amazon.com/stores/Claie-Aventur/author/B00EZMNFJM?ref=ap_rdr&shoppingPortalEnabled=true&ccs_id=4a35d968-bb24-4146-996f-2eaa452c893f",
    ],
  };

  const assoConnectLink =
    "https://claie-des-sens.assoconnect.com/collect/description/780268-f-adhesion-annuelle";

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
              L&apos;ESPACE <br className="hidden sm:block" />
              <span className="text-dore-fonce italic">CLAIE DES SENS</span>
            </h1>

            <p className="text-xl leading-8 text-texte-doux mb-12 max-w-2xl mx-auto font-medium">
              Passer de guérir son histoire à créer son existence
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button
                href="/mots-de-la-presidente"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Mots de la Présidente
              </Button>
              <Button
                href="/contact"
                variant="outline"
                className="w-full sm:w-auto"
              >
                Prendre contact
              </Button>
              {/* BOUTON ADHÉSION SANS LOGO */}
              <Button
                href={assoConnectLink}
                variant="primary"
                className="w-full sm:w-auto bg-sauge hover:bg-sauge-clair text-texte flex items-center justify-center gap-2 border border-sauge-clair"
              >
                Adhérer
              </Button>
            </div>

            {/* TEXTE INTRO (Document Word) */}
            <div className="max-w-2xl mx-auto text-left font-heading italic text-lg md:text-xl text-texte-doux leading-relaxed space-y-4">
              <p>Il y a des moments où la vie nous invite à nous arrêter.</p>
              <p>
                Parce que quelque chose ne nous convient plus, parce qu&apos;une
                relation, une séparation, une épreuve ou une transition bouscule
                nos repères. Parfois aussi, après avoir beaucoup compris et
                traversé, une question nouvelle surgit :
              </p>
              <p className="text-center font-semibold text-violet my-4">
                « Comment ai-je profondément envie de vivre maintenant ? »
              </p>
              <p>
                <span className="font-semibold not-italic text-texte">
                  CLAIE DES SENS
                </span>{" "}
                accompagne, femmes, hommes, adolescents, couples, familles et
                futurs parents afin que vous trouviez un appui pour franchir les
                passages de l&apos;existence.
              </p>
              <p>
                Cet espace n&apos;est pas là pour vous apprendre qui devenir. Il
                est là pour vous aider à retrouver assez de sécurité, de
                conscience et de liberté intérieure pour choisir, vous-même, qui
                vous souhaitez être et comment vous souhaitez vivre.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION IMAGE DE L'ASSOCIATION */}
        <section className="w-full bg-white/50 border-y border-sauge-clair/30 py-16 px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-lg overflow-hidden shadow-xl border border-sauge-clair/50 bg-white">
              <Image
                src="/images/l_association.webp"
                alt="L'association Claie des Sens - Accueillir, Accompagner, Transmettre, Agir Ensemble"
                width={1920}
                height={1080}
                className="w-full h-auto object-contain"
                priority
                fetchPriority="high"
                quality={75}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1024px"
              />
            </div>

            {/* BLOC TEXTE + QR CODE ADHÉSION */}
            <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-8 bg-sauge/10 p-6 md:p-8 rounded-lg border border-sauge/30 shadow-sm">
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-heading mb-3 text-sauge">
                  Rejoignez l&apos;aventure Claie des Sens
                </h3>
                <p className="text-texte-doux leading-relaxed text-sm md:text-base">
                  En adhérant à notre association, vous soutenez nos actions et
                  bénéficiez d&apos;un accès privilégié à nos ateliers et
                  événements. Scannez le QR code ci-contre avec votre téléphone
                  ou cliquez sur le bouton d&apos;adhésion pour nous rejoindre.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white p-2 rounded-md border border-sauge-clair shadow-sm">
                  <Image
                    src="/images/adhesion/qr-code-adhesion.webp"
                    alt="QR Code pour adhérer à Claie des Sens"
                    width={130}
                    height={130}
                    className="object-contain"
                  />
                </div>
                <span className="text-xs text-texte font-semibold mt-2">
                  Scannez pour adhérer
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION LE CHEMINEMENT */}
        <section className="py-24 px-6 lg:px-8 bg-fond">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-heading text-violet mb-6">
                SE RENCONTRER • SE LIBÉRER • SE POSITIONNER • INCARNER • CRÉER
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
                  Mais ce qui nous a construits ne doit pas forcément décider de
                  la suite.
                </strong>
                <br />
                L&apos;association CLAIE DES SENS propose par ses prises en
                charge d&apos;avancer par étape, chacune à son rythme.
              </p>
            </div>

            <div className="space-y-12">
              <div className="border-l-2 border-violet pl-6 py-2">
                <h3 className="text-2xl font-heading text-violet italic mb-4">
                  SE RENCONTRER
                </h3>
                <p className="text-texte-doux leading-relaxed">
                  Prenez le temps de regarder ce qui est là, aujourd&apos;hui,
                  sans détour. Reconnaissez vos émotions, vos besoins, vos
                  valeurs, vos limites, vos façons de fonctionner, vos
                  blessures, votre chemin parcouru. Et aussi les répétitions
                  qui, parfois, continuent de jouer leur partition dans votre
                  vie. Se rencontrer d&apos;abord, avant de vouloir se
                  transformer.
                </p>
              </div>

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

        {/* SECTION L'APPROCHE & L'ESPACE */}
        <section className="py-24 px-6 lg:px-8 bg-violet/5 border-y border-violet/10">
          <div className="max-w-4xl mx-auto space-y-16">
            <div>
              <h2 className="text-3xl font-heading text-violet mb-8 text-center md:text-left">
                UNE APPROCHE GLOBALE ET HUMAINE
              </h2>
              <div className="text-texte-doux leading-relaxed space-y-4 text-lg">
                <p>
                  Chacun arrive avec son histoire, son rythme, ses besoins, sa
                  sensibilité. Il n&apos;y a pas de chemin identique pour tous.
                </p>
                <p>
                  Nos accompagnements s&apos;appuient sur plusieurs critères
                  selon la personne et ce qu&apos;elle traverse :
                </p>
                <p>
                  L&apos;écoute et la parole, la conscience émotionnelle et
                  corporelle, la relation, la pleine conscience et diverses
                  pratiques d&apos;arts créatifs quand elles ont leur place, les
                  temps d&apos;intégration, les expériences individuelles et
                  collectives, et la dimension spirituelle pour qui souhaite
                  l&apos;explorer.
                </p>
                <p className="font-semibold text-texte mt-6">
                  L&apos;outil ne dirige pas. La personne reste au centre.
                </p>
              </div>
            </div>

            <div className="pt-12 border-t border-violet/20">
              <h2 className="text-3xl font-heading text-violet mb-8 text-center md:text-left">
                UN ESPACE À RESPECTER ET À PRÉSERVER
              </h2>
              <div className="text-texte-doux leading-relaxed space-y-4 text-lg">
                <p>
                  L&apos;association CLAIE DES SENS est un espace pensé pour que
                  chacun puisse se poser, se libérer, respirer, se rencontrer et
                  avancer, dans une ambiance à la fois respectueuse et
                  sécurisante.
                </p>
                <p>
                  Un espace prend vie par la manière dont on l&apos;habite.
                  Courtoisie, discrétion, bienveillance, responsabilité,
                  conscience de l&apos;autre : ces principes simples sont le
                  socle de notre quotidien.
                </p>
                <p>
                  Que vous veniez pour quelques heures, un week-end ou un séjour
                  plus long, nous vous invitons à entrer dans cet esprit.
                  C&apos;est ensemble que nous protégeons la sécurité,
                  l&apos;harmonie et la qualité de présence du lieu.
                </p>
                <p>
                  Pour garder des échanges proches et profonds, nous limitons
                  volontairement le nombre de participants aux rencontres
                  collectives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION L'ENGAGEMENT */}
        <section className="py-24 px-6 lg:px-8 bg-fond">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading text-texte mb-8 text-center md:text-left">
              NOTRE PRÉSENCE. NOTRE ENGAGEMENT
            </h2>
            <div className="text-texte-doux leading-relaxed space-y-6 text-lg">
              <p className="font-semibold text-texte">
                « On peut reconnaître son histoire sans rester enfermé dedans ».
              </p>

              <p>
                Nous accompagnons les femmes et les hommes dans ces passages où
                quelque chose demande à être rencontré, compris, libéré, ou
                simplement choisi autrement. Notre engagement repose sur
                quelques principes simples : présence, discernement,
                responsabilité, respect, conscience, liberté.
              </p>

              <p>
                Nous ne sommes pas là pour décider à votre place, ni pour vous
                dire qui devenir. Nous sommes là pour tenir un espace assez
                juste, assez sûr, assez conscient, assez sécure pour que vous
                puissiez entendre ce qui vous appartient vraiment, retrouver
                votre capacité de choisir et reprendre votre place dans votre
                propre vie.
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

        {/* SECTION APPEL À L'ACTION - Les Livres */}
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
              className="bg-dore hover:bg-dore-fonce text-white"
            >
              Découvrir ses livres
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
