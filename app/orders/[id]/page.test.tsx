import { render, screen } from "@testing-library/react";

import OrderDetailPage from "./page";

describe("OrderDetailPage", () => {
  it("renders order detail title", async () => {
    const page = await OrderDetailPage({
      params: Promise.resolve({ id: "ORD-202603-001" }),
    });

    render(page);

    expect(
      screen.getByRole("heading", { name: /ORD-202603-001/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/希望使用环保包装/i)).toBeInTheDocument();
  });
});
