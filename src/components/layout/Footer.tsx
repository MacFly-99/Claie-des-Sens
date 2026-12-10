import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const navigation = [
    { name: "Notre Mission", href: "/" },
    { name: "Mots de la Présidente", href: "/mots-de-la-presidente" },
    { name: "Les Livres", href: "/livres" },
    { name: "Contact", href: "/contact" },
  ];

  const assoConnectLink =
    "https://claie-des-sens.assoconnect.com/collect/description/780268-f-adhesion-annuelle";

  return (
    <footer className="bg-fond border-t border-sauge-clair mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-center md:text-left">
          {/* Colonne 1 : Logo */}
          <div className="flex flex-col items-center md:items-start space-y-4 md:col-span-3">
            <Link href="/" className="p-2 -m-2">
              <Image
                src="/logo.png"
                alt="Claie des Sens"
                width={140}
                height={50}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-[10px] tracking-widest uppercase text-texte-doux font-heading">
              L&apos;Association Claie des Sens
            </p>
          </div>

          {/* Colonne 2 : Slogan, Adhésion & Copyright */}
          <div className="flex flex-col items-center space-y-4 md:col-span-4 text-center px-4">
            <p className="text-sm font-heading tracking-widest text-texte uppercase">
              Accompagner - Guider - Transmettre
            </p>

            {/* BLOC ADHÉSION */}
            <div className="w-full max-w-xs p-4 bg-sauge/10 rounded-md border border-sauge/30 my-2 flex flex-col items-center">
              <p className="text-sm font-heading text-texte font-semibold mb-3">
                Rejoignez l&apos;association
              </p>
              <a
                href={assoConnectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-sauge hover:bg-sauge-clair text-texte text-sm font-medium rounded transition-colors shadow-sm"
              >
                Lien Adhésion
              </a>
            </div>

            <p className="text-xs text-texte-doux">© 2015 par Claie AVENTUR</p>
            <p className="text-xs text-texte-doux max-w-sm">
              « © CLAIE DES SENS - Tous droits réservés. Toute reproduction ou
              imitation des concepts et programmes de l&apos;Espace est
              interdite. »
            </p>
          </div>

          {/* Colonne 3 : Contact */}
          <div className="flex flex-col items-center md:items-start space-y-2 md:col-span-3">
            <p className="text-xs font-heading tracking-widest text-texte uppercase mb-2">
              Contact
            </p>
            <a
              href="mailto:contact.claiedessens@gmail.com"
              className="text-sm font-medium text-texte-doux hover:text-dore-fonce transition-colors py-2"
            >
              contact.claiedessens@gmail.com
            </a>
            <a
              href="tel:+33788265230"
              className="text-sm font-medium text-texte-doux hover:text-dore-fonce transition-colors py-2"
            >
              +33 7 88 26 52 30
            </a>
          </div>

          {/* Colonne 4 : Navigation & Légal */}
          <div className="flex flex-col items-center md:items-start space-y-6 md:col-span-2">
            <div className="flex flex-col items-center md:items-start space-y-1">
              <p className="text-xs font-heading tracking-widest text-texte uppercase mb-2">
                Navigation
              </p>
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-texte-doux hover:text-dore-fonce transition-colors py-2 px-1"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="flex flex-col items-center md:items-start space-y-1 pt-4 border-t border-sauge-clair/50 w-full">
              <Link
                href="/politique-de-confidentialite"
                className="text-xs font-medium text-texte-doux hover:text-dore-fonce underline transition-colors text-left py-2 px-1"
              >
                CONFIDENTIALITÉ
              </Link>
              <Link
                href="/mentions-legales"
                className="text-xs font-medium text-texte-doux hover:text-dore-fonce underline transition-colors text-left py-2 px-1"
              >
                MENTIONS LÉGALES
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
