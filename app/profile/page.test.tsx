import { render, screen } from "@testing-library/react";

import ProfilePage from "./page";

describe("ProfilePage", () => {
  it("renders profile heading and recent orders", () => {
    render(<ProfilePage />);

    expect(screen.getByRole("heading", { name: /绿色行动伙伴/i })).toBeInTheDocument();
    expect(screen.getByText(/最近订单/i)).toBeInTheDocument();
    expect(screen.getByText(/ORD-202603-001/i)).toBeInTheDocument();
  });
});
