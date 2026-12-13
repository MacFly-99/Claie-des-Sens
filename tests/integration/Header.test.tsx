import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Header from "@/components/layout/Header";

describe("Header", () => {
  it("affiche les liens de navigation principaux", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: /notre mission/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /mots de la présidente/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /les livres/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /contact/i })).toBeInTheDocument();
  });
});
