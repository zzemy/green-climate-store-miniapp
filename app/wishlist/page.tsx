import Link from "next/link";

import { WishlistPanel } from "@/components/wishlist-panel";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  return (
    <main className="page-canvas">
      <div className="mx-auto flex max-w-[430px] flex-col px-4 py-5">
        <Button asChild variant="link" className="h-auto w-fit px-0 text-foreground/70">
          <Link href="/profile">← 返回用户中心</Link>
        </Button>
        <div className="mt-4">
          <WishlistPanel />
        </div>
      </div>
    </main>
  );
}
