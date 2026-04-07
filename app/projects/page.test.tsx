import { render, screen } from "@testing-library/react";

import ProjectsPage from "./page";

describe("ProjectsPage", () => {
  it("renders project list", () => {
    render(<ProjectsPage />);

    expect(screen.getByRole("heading", { name: /公益项目/i })).toBeInTheDocument();
    expect(screen.getAllByText(/校园自然教育包/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/社区减碳倡议/i).length).toBeGreaterThan(0);
  });
});
