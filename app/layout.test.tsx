jest.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

import { renderToStaticMarkup } from "react-dom/server";
import RootLayout, { metadata } from "./layout";

describe("RootLayout", () => {
  it("exports metadata used by Next.js", () => {
    expect(metadata).toMatchObject({
      title: "绿色低碳公益文创商店",
      description: "面向绿色低碳、气候传播与公益方向的文创电商小程序首页模板。",
    });
  });

  it("renders html/body with font variables and children", () => {
    const markup = renderToStaticMarkup(
      <RootLayout>
        <main>content</main>
      </RootLayout>
    );

    expect(markup).toContain('<html lang="zh-CN">');
    expect(markup).toContain("antialiased");
    expect(markup).toContain("<main>content</main>");
    expect(markup).toContain("绿色低碳公益电商");
  });
});
