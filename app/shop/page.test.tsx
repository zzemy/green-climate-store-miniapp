import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ShopPage from "./page";

describe("Shop Page", () => {
  it("renders product catalog entries", () => {
    render(<ShopPage />);
    expect(screen.getByText(/碳迹森林帆布袋/i)).toBeInTheDocument();
    expect(screen.getByText(/气候行动保温杯/i)).toBeInTheDocument();
    expect(screen.getByText(/地球呼吸香薰礼盒/i)).toBeInTheDocument();
    expect(screen.getByText(/森林共生手账本/i)).toBeInTheDocument();
  });

  it("filters products by category", async () => {
    const user = userEvent.setup();
    render(<ShopPage />);

    await user.click(screen.getByRole("button", { name: "自然文创" }));

    expect(screen.getByText(/森林共生手账本/i)).toBeInTheDocument();
    expect(screen.queryByText(/碳迹森林帆布袋/i)).not.toBeInTheDocument();
    expect(screen.getByText(/当前共 1 件商品/i)).toBeInTheDocument();
  });

  it("searches products by keyword", async () => {
    const user = userEvent.setup();
    render(<ShopPage />);

    await user.type(
      screen.getByPlaceholderText(/搜索商品名、分类、标签/i),
      "手账",
    );

    expect(screen.getByText(/森林共生手账本/i)).toBeInTheDocument();
    expect(screen.queryByText(/气候行动保温杯/i)).not.toBeInTheDocument();
  });

  it("shows the mapped impact destination on product cards", () => {
    render(<ShopPage />);

    expect(screen.getAllByText(/支持去向/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/社区减碳倡议/i).length).toBeGreaterThan(0);
  });
});
