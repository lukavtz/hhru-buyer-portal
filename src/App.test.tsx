import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

beforeEach(() => {
  window.history.replaceState(null, "", "/");
});

describe("buyer order page", () => {
  it("shows the order, the preliminary total and the pending position", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /853933/ }),
    ).toBeInTheDocument();
    expect(screen.getByText("9 / 10")).toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: "Подобрано позиций" }),
    ).toHaveAttribute("aria-valuenow", "9");
    expect(screen.getAllByText(/131\s786\s₽/).length).toBeGreaterThan(0);
    expect(screen.getByText("Тройник DN160/110 45°")).toBeInTheDocument();
    expect(screen.getByText("Ожидает подбора")).toBeInTheDocument();
    expect(screen.getByText(/позиция 10 не включена/)).toBeInTheDocument();
  });

  it("offers a real training PDF invoice download", () => {
    render(<App />);

    const links = screen.getAllByRole("link", { name: /Скачать/ });
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "/materials/invoice-demo.pdf");
      expect(link).toHaveAttribute("download");
    }
  });

  it("filters positions by name or supplier article", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("Поиск по позициям"), "DEMO-009");
    expect(
      screen.getByText("Клапан обратный канализационный DN110"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Тройник DN160/110 45°")).not.toBeInTheDocument();
  });

  it("switches demo stages and keeps the URL in sync", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /Демо/ }));
    await user.click(screen.getByRole("button", { name: "Готово" }));
    expect(screen.getByText("10 / 10")).toBeInTheDocument();
    expect(screen.getAllByText(/134\s346\s₽/).length).toBeGreaterThan(0);
    expect(window.location.search).toContain("state=ready");

    await user.click(screen.getByRole("button", { name: /Демо/ }));
    await user.click(screen.getByRole("button", { name: "Получена" }));
    expect(screen.getByText("0 / 10")).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Скачать/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Счёт ещё не сформирован")).toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: "Подобрано позиций" }),
    ).toHaveAttribute("aria-valuenow", "0");
  });

  it("keeps payment separate from the processing stage", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /Демо/ }));
    await user.click(
      screen.getByRole("button", { name: "Оплачено (демо)" }),
    );

    expect(screen.getByText("9 / 10")).toBeInTheDocument();
    expect(
      screen.getAllByText("Оплачено (демо)").length,
    ).toBeGreaterThan(1);
    expect(window.location.search).toContain("payment=paid");
  });

  it("restores a demo stage from a deep link", () => {
    window.history.replaceState(
      null,
      "",
      "/?state=awaiting_confirmation&payment=paid",
    );
    render(<App />);

    expect(screen.getByText("10 / 10")).toBeInTheDocument();
    expect(screen.getByText(/Требуется ваше действие/)).toBeInTheDocument();
    expect(screen.getAllByText("Оплачено (демо)").length).toBeGreaterThan(1);
  });
});
