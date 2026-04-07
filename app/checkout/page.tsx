import Link from "next/link";

import { CheckoutPanel } from "@/components/checkout-panel";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
  return (
    <main className="page-canvas">
      <div className="mx-auto flex max-w-[430px] flex-col px-4 py-5">
        <Button asChild variant="link" className="h-auto w-fit px-0 text-foreground/70">
          <Link href="/cart">← 返回购物车</Link>
        </Button>
        <div className="mt-4">
          <CheckoutPanel />
        </div>
      </div>
    </main>
  );
}
