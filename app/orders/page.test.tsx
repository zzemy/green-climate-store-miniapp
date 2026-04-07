import { render, screen } from "@testing-library/react";

import OrdersPage from "./page";

describe("OrdersPage", () => {
  it("renders orders heading and order id", () => {
    render(<OrdersPage />);

    expect(screen.getByRole("heading", { name: /我的订单/i })).toBeInTheDocument();
    expect(screen.getByText(/ORD-202603-001/i)).toBeInTheDocument();
  });
});
