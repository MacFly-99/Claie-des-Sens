import { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Prenez contact avec Claie des Sens. Retrouvez les coordonnées de l&apos;association, les liens vers les réseaux sociaux et les ouvrages de Claie Aventur.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Contact() {
  const assoConnectLink =
    "https://claie-des-sens.assoconnect.com/collect/description/780268-f-adhesion-annuelle";

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION HERO */}
      <section className="relative px-6 pt-24 pb-16 lg:px-8 bg-fond border-b border-sauge-clair/30">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <div className="text-center">
            <h1 className="text-5xl font-heading tracking-tight text-texte sm:text-6xl mb-6">
              Prendre <span className="text-dore italic">Contact</span>
            </h1>
            <p className="text-lg leading-8 text-texte-doux max-w-2xl mx-auto">
              Une question, un besoin d&apos;accompagnement ou simplement
              l&apos;envie d&apos;échanger ? N&apos;hésitez pas à me joindre
              directement via les coordonnées ci-dessous.
            </p>
          </div>
        </div>
      </section>

      {/* GRILLE DE CONTACT */}
      <section className="py-16 px-6 lg:px-8 bg-violet/5 border-b border-violet/10 grow">
        <div className="max-w-6xl mx-auto">
          {/* Modification de la grille en 3 colonnes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CARTE EMAIL */}
            <a
              href="mailto:contact.claiedessens@gmail.com"
              className="group bg-white p-8 rounded-sm shadow-sm border border-violet/20 hover:border-violet transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-violet/10 text-violet rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-heading text-texte mb-2">
                Par courriel
              </h2>
              <p className="text-texte-doux font-medium break-all text-sm">
                contact.claiedessens@gmail.com
              </p>
              <p className="text-xs text-violet font-semibold mt-4 group-hover:underline">
                M&apos;écrire un email
              </p>
            </a>

            {/* CARTE TELEPHONE */}
            <a
              href="tel:+33788265230"
              className="group bg-white p-8 rounded-sm shadow-sm border border-dore/20 hover:border-dore transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-dore/10 text-dore-fonce rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-heading text-texte mb-2">
                Par téléphone
              </h2>
              <p className="text-texte-doux font-medium">+33 7 88 26 52 30</p>
              <p className="text-xs text-dore-fonce font-semibold mt-4 group-hover:underline">
                M&apos;appeler
              </p>
            </a>

            {/* NOUVELLE CARTE ADHÉSION */}
            <a
              href={assoConnectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-sauge/10 p-8 rounded-sm shadow-sm border border-sauge/40 hover:border-sauge transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-white text-texte rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform p-2 shadow-sm border border-sauge-clair">
                <Image
                  src="/images/adhesion/logo-assoconnect.webp"
                  alt="AssoConnect"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <h2 className="text-2xl font-heading text-texte mb-2">Adhérer</h2>
              <p className="text-texte-doux font-medium text-sm mb-4">
                Rejoignez l&apos;association et soutenez nos actions.
              </p>
              <p className="text-xs text-texte font-semibold mt-auto group-hover:underline">
                Devenir membre
              </p>
            </a>

            {/* CARTE RESEAUX SOCIAUX */}
            <div className="bg-white p-8 rounded-sm shadow-sm border border-violet/20 flex flex-col items-center text-center md:col-span-3 mt-4">
              <div className="w-16 h-16 bg-violet/10 text-violet rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-heading text-texte mb-6">
                Sur les réseaux & en ligne
              </h2>

              <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/claiedessens"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-6 py-3 bg-violet text-white rounded-sm hover:bg-violet-clair transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/claiedessens?cnvx=MWk5OWtpdjZoN3FhZA%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-6 py-3 bg-violet text-white rounded-sm hover:bg-violet-clair transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  Instagram
                </a>

                {/* Amazon (Livres) */}
                <a
                  href="https://www.amazon.com/stores/Claie-Aventur/author/B00EZMNFJM?ref=ap_rdr&shoppingPortalEnabled=true&ccs_id=4a35d968-bb24-4146-996f-2eaa452c893f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-6 py-3 bg-dore text-white rounded-sm hover:bg-dore-fonce transition-colors"
                >
                  <svg
                    className="w-5 h-5"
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
                  Acheter ses livres
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFORMATIONS PRATIQUES */}
      <section className="py-24 px-6 lg:px-8 bg-sauge-clair/20 border-b border-sauge-clair/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading text-texte mb-4">
              Informations pratiques
            </h2>
            <p className="text-texte-doux text-lg">
              Retrouvez toutes les informations et les modalités d&apos;accueil
              de l&apos;association.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Bloc Livret - Entièrement cliquable */}
            <Link
              href="/livret-accueil"
              className="group relative bg-white p-8 md:p-10 rounded-lg border border-sauge-clair/60 shadow-md hover:shadow-2xl hover:-translate-y-1 hover:border-violet transition-all duration-300 flex flex-col items-start overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-violet transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <h3 className="text-2xl font-heading text-texte mb-4 group-hover:text-violet transition-colors">
                Livret d&apos;accueil
              </h3>
              <p className="text-texte-doux mb-8 grow leading-relaxed">
                Découvrez le cadre de l&apos;accompagnement, les étapes du
                parcours, les conditions de protection et la description de
                l&apos;espace.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-violet group-hover:text-violet-clair transition-colors">
                Lire le livret d&apos;accueil
                <svg
                  className="ml-2 w-5 h-5 transform group-hover:translate-x-2 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </span>
            </Link>

            {/* Bloc Informations - Entièrement cliquable */}
            <Link
              href="/informations-modalites"
              className="group relative bg-white p-8 md:p-10 rounded-lg border border-sauge-clair/60 shadow-md hover:shadow-2xl hover:-translate-y-1 hover:border-dore transition-all duration-300 flex flex-col items-start overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-dore transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <h3 className="text-2xl font-heading text-texte mb-4 group-hover:text-dore-fonce transition-colors">
                Informations et Modalités
              </h3>
              <p className="text-texte-doux mb-8 grow leading-relaxed">
                Consultez les informations et modalités de l&apos;association
                pour les différents accompagnements, ateliers et séjours.
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-dore-fonce group-hover:text-dore transition-colors">
                Consulter les informations et modalités
                <svg
                  className="ml-2 w-5 h-5 transform group-hover:translate-x-2 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION LOCALISATION */}
      <section className="py-16 px-6 lg:px-8 bg-fond text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-heading text-violet mb-4">
            L&apos;association se situe toujours dans un cadre naturel et
            apaisant, propice au ressourcement et à la reconnexion à soi.
          </h2>
          <p className="text-texte-doux leading-relaxed mb-6">
            Les séances, ateliers et séjours se déroulent dans differents
            endroits qui sont choisis pour leur calme et leur harmonie notamment
            avec la nature. Pour plus de détails sur les lieux et les dates des
            événements, n&apos;hésitez pas à me contacter directement.
          </p>
          <p className="text-sm font-semibold text-texte">
            L&apos;Espace Claie des Sens — Le Claie Des Lys
            <br />9 route des Terments, 01260 Haut Valromey
          </p>
        </div>
      </section>
    </div>
  );
}
