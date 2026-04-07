import { useShopStore } from "./use-shop-store";

describe("useShopStore", () => {
  beforeEach(() => {
    useShopStore.setState({ wishlist: [], cart: [] });
  });

  it("toggles wishlist items", () => {
    useShopStore.getState().toggleWishlist("item-a");
    expect(useShopStore.getState().wishlist).toEqual(["item-a"]);

    useShopStore.getState().toggleWishlist("item-a");
    expect(useShopStore.getState().wishlist).toEqual([]);
  });

  it("adds and removes cart quantities", () => {
    useShopStore.getState().addToCart("item-a");
    useShopStore.getState().addToCart("item-a");

    expect(useShopStore.getState().cart).toEqual([
      { slug: "item-a", quantity: 2 },
    ]);

    useShopStore.getState().removeFromCart("item-a");
    expect(useShopStore.getState().cart).toEqual([
      { slug: "item-a", quantity: 1 },
    ]);

    useShopStore.getState().removeFromCart("item-a");
    expect(useShopStore.getState().cart).toEqual([]);
  });
});
