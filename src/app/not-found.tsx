import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-[70vh] items-center justify-center px-6 py-24 bg-fond text-center">
      {/* Numéro 404 stylisé */}
      <h1 className="text-8xl md:text-9xl font-heading text-dore/30 mb-4 select-none">
        404
      </h1>

      <h2 className="text-3xl md:text-4xl font-heading text-violet mb-6">
        Cette page s&apos;est égarée...
      </h2>

      <p className="text-lg text-texte-doux max-w-lg mx-auto mb-10">
        Il semble que le chemin que vous cherchez n&apos;existe pas ou ait été
        déplacé. Ne vous inquiétez pas, il y a toujours un moyen de retrouver
        son chemin.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button href="/" variant="secondary">
          Retour à l&apos;accueil
        </Button>
        <Button href="/contact" variant="outline">
          Me contacter
        </Button>
      </div>
    </div>
  );
}
