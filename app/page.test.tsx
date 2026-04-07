import { render, screen } from "@testing-library/react";

import Home from "./page";

describe("Home Page", () => {
  it("renders the main entry content", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", {
      name: /买一份喜欢的礼物/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("renders the main campaign slogan", () => {
    render(<Home />);
    expect(screen.getByText(/买一份喜欢的礼物/i)).toBeInTheDocument();
    expect(screen.getByText(/顺手支持真实公益/i)).toBeInTheDocument();
  });

  it("renders main links", () => {
    render(<Home />);
    expect(
      screen
        .getAllByRole("link", { name: /去逛绿色商品/i })
        .some((link) => link.getAttribute("href") === "/shop#products"),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link", { name: /查看支持中的项目/i })
        .some((link) => link.getAttribute("href") === "/projects"),
    ).toBe(true);
  });

  it("renders featured product entries", () => {
    render(<Home />);
    expect(screen.getAllByText(/碳迹森林帆布袋/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/气候行动保温杯/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/地球呼吸香薰礼盒/i).length).toBeGreaterThan(0);
  });

  it("renders impact teaser projects", () => {
    render(<Home />);
    expect(screen.getAllByText(/校园自然教育包/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/社区减碳倡议/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/商品与项目的对应示例/i)).toBeInTheDocument();
  });

  it("renders impact statistics", () => {
    render(<Home />);
    expect(screen.getAllByText(/12,480kg/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/36/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/8/i).length).toBeGreaterThan(0);
  });

  it("keeps featured goods and impact sections", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: /本周精选/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /支持中的公益项目/i })).toBeInTheDocument();
  });
});
