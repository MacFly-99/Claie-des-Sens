"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Notre Mission", href: "/" },
    { name: "Mots de la Présidente", href: "/mots-de-la-presidente" },
    { name: "Les Livres", href: "/livres" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="bg-fond/90 backdrop-blur-md sticky top-0 z-50 border-b border-sauge-clair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo + Texte */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="flex items-center group">
              <Image
                src="/logo.png"
                alt="Logo Claie des Sens"
                width={160}
                height={60}
                className="h-16 w-auto object-contain transition-transform group-hover:scale-105"
                priority
              />
              <div className="hidden lg:block ml-4 pl-4 border-l border-dore/40">
                <span className="block font-heading text-lg tracking-[0.15em] text-texte uppercase leading-tight">
                  L&apos;Association
                </span>
                <span className="block font-heading text-lg tracking-[0.15em] text-dore italic leading-tight">
                  Claie des Sens
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-texte-doux hover:text-dore transition-colors uppercase tracking-wider"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Bouton Menu Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-texte hover:text-dore focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-fond border-b border-sauge-clair absolute w-full left-0 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-texte-doux hover:text-dore hover:bg-sauge-clair/20 rounded-md"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
