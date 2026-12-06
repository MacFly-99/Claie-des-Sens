import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet";

  const variants = {
    primary: "bg-dore text-white hover:bg-dore-fonce",
    secondary: "bg-violet text-white hover:bg-violet-clair",
    // Modification ici pour le contraste (bordure et texte violets)
    outline:
      "border border-violet text-violet hover:bg-violet hover:text-white",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
}
