import Image from "next/image";
import { notFound } from "next/navigation";

import { userOrders } from "@/lib/user";

type OrderDetailPanelProps = {
  id: string;
};

export function OrderDetailPanel({ id }: OrderDetailPanelProps) {
  const order = userOrders.find((item) => item.id === id);

  if (!order) {
    notFound();
  }

  return (
    <section className="paper-panel rounded-[1.9rem] p-4">
      <div className="grid gap-4">
        <div className="editorial-dark rounded-[1.75rem] p-6 shadow-[0_18px_48px_rgba(79,95,77,0.18)]">
          <p className="text-sm tracking-[0.25em] uppercase text-white/70">Order Detail</p>
          <h1 className="mt-3 text-[1.8rem] leading-[1.25] font-black">{order.id}</h1>
          <p className="mt-2 text-pretty text-sm text-white/88">{order.title}</p>
          <p className="mt-4 text-sm font-semibold text-[#e7d8a9]">当前状态：{order.status}</p>
        </div>

        <div className="soft-card p-3">
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <Image
              src="/editorial-community.svg"
              alt="订单详情与公益反馈插画"
              width={1200}
              height={900}
              sizes="(max-width: 640px) 100vw, 50vw"
              className="h-full min-h-56 w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#243325]/34 to-transparent" />
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        <section className="soft-card p-5">
          <p className="section-kicker">订单商品</p>
          <div className="mt-4 flex flex-col gap-3">
            {order.items.map((item) => (
              <div key={item} className="rounded-[1.2rem] bg-secondary/60 px-4 py-4 text-pretty text-sm leading-7 text-foreground/80">
                {item}
              </div>
            ))}
          </div>
        </section>

        <aside className="tinted-card p-5">
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">配送与说明</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-foreground/75">
            <p>
              <strong className="text-foreground">收货人：</strong>
              {order.consignee}
            </p>
            <p>
              <strong className="text-foreground">地址：</strong>
              {order.address}
            </p>
            <p>
              <strong className="text-foreground">备注：</strong>
              {order.note}
            </p>
            <p>
              <strong className="text-foreground">订单金额：</strong>
              {order.amount}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
