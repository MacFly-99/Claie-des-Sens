import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Header from "@/components/layout/Header";

describe("Header", () => {
  it("affiche les liens de navigation principaux", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: /l'univers/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /découvrir claie/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /les livres/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /contact/i })).toBeInTheDocument();
  });
});
