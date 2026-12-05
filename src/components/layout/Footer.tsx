import Link from "next/link";

export default function Footer() {
  const navigation = [
    { name: "L'Univers de l'Association", href: "/" },
    { name: "Découvrir Claie", href: "/decouvrir-claie" },
    { name: "Les Livres de Claie", href: "/livres" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-fond border-t border-sauge-clair mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-center md:text-left">
          {/* Colonne 1 : Emplacement Logo */}
          <div className="flex flex-col items-center md:items-start space-y-4 md:col-span-3">
            {/* TODO: Insérer le logo officiel du client ici */}
            <div className="w-32 h-16 bg-sauge-clair/20 border border-dashed border-texte-doux/30 flex items-center justify-center text-xs text-texte-doux">
              Emplacement Logo
            </div>
          </div>

          {/* Colonne 2 : Slogan & Copyright */}
          <div className="flex flex-col items-center space-y-3 md:col-span-5 text-center px-4">
            <p className="text-sm font-heading tracking-widest text-texte uppercase">
              Accompagner - Guider - Transmettre
            </p>
            <p className="text-xs text-texte-doux">© 2015 par Claie AVENTUR</p>
            <p className="text-xs text-texte-doux max-w-sm">
              « © CLAIE DES SENS - Tous droits réservés. Toute reproduction ou
              imitation des concepts et programmes de l&apos;Espace est
              interdite. »
            </p>
          </div>

          {/* Colonne 3 : Navigation */}
          <div className="flex flex-col items-center md:items-start space-y-2 md:col-span-2">
            <p className="text-xs font-heading tracking-widest text-texte uppercase mb-2">
              Navigation
            </p>
            <nav className="flex flex-col items-center md:items-start space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-texte-doux hover:text-dore transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Colonne 4 : Pages légales */}
          <div className="flex flex-col items-center md:items-start space-y-2 md:col-span-2">
            <p className="text-xs font-heading tracking-widest text-texte uppercase mb-2">
              Informations
            </p>
            <div className="flex flex-col items-center md:items-start space-y-2">
              <Link
                href="/politique-de-confidentialite"
                className="text-xs font-medium text-texte hover:text-dore underline transition-colors text-left"
              >
                POLITIQUE DE
                <br className="hidden md:block" /> CONFIDENTIALITÉ
              </Link>
              <Link
                href="/mentions-legales"
                className="text-xs font-medium text-texte hover:text-dore underline transition-colors text-left"
              >
                MENTIONS
                <br className="hidden md:block" /> LÉGALES
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
