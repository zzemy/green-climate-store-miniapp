import { render, screen } from "@testing-library/react";

import CheckoutPage from "./page";

describe("CheckoutPage", () => {
  it("renders checkout title", () => {
    render(<CheckoutPage />);

    expect(screen.getByRole("heading", { name: /结算页/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /返回购物车/i })).toHaveAttribute(
      "href",
      "/cart",
    );
    expect(screen.getByDisplayValue(/绿色行动伙伴/i)).toBeInTheDocument();
  });
});
