import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Button from "@/components/ui/Button";

describe("Button", () => {
  it("affiche le texte passé en children", () => {
    render(<Button>Cliquer ici</Button>);
    expect(screen.getByText("Cliquer ici")).toBeInTheDocument();
  });

  it("appelle la fonction onClick quand on clique", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Cliquer</Button>);

    await userEvent.click(screen.getByText("Cliquer"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
