import Link from "next/link";
import type { Metadata } from "next";

import { OrderDetailPanel } from "@/components/order-detail-panel";
import { Button } from "@/components/ui/button";
import { userOrders } from "@/lib/user";

type OrderDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return userOrders.map((order) => ({
    id: order.id,
  }));
}

export async function generateMetadata({
  params,
}: OrderDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `${id} | 订单详情`,
  };
}

export default async function OrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { id } = await params;

  return (
    <main className="page-canvas">
      <div className="mx-auto flex max-w-[430px] flex-col px-4 py-5">
        <Button asChild variant="link" className="h-auto w-fit px-0 text-foreground/70">
          <Link href="/orders">← 返回我的订单</Link>
        </Button>
        <div className="mt-4">
          <OrderDetailPanel id={id} />
        </div>
      </div>
    </main>
  );
}
