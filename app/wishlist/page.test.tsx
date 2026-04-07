import { render, screen } from "@testing-library/react";

import WishlistPage from "./page";

describe("WishlistPage", () => {
  it("renders wishlist heading", () => {
    render(<WishlistPage />);

    expect(screen.getByRole("heading", { name: /绿色心愿单/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /返回用户中心/i })).toHaveAttribute(
      "href",
      "/profile",
    );
  });
});
