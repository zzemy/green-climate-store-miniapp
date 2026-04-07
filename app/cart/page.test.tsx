import { render, screen } from "@testing-library/react";

import CartPage from "./page";

describe("CartPage", () => {
  it("renders cart title and home link", () => {
    render(<CartPage />);

    expect(screen.getByRole("heading", { name: /购物车/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /返回首页/i })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
