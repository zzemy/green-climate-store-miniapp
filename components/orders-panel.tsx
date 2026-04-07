import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { userOrders } from "@/lib/user";

export function OrdersPanel() {
  return (
    <section className="paper-panel rounded-[1.9rem] p-4">
      <div className="grid gap-5">
        <div>
          <p className="section-kicker">Orders</p>
          <h1 className="section-title">我的订单</h1>
          <p className="section-copy">
            查看你的绿色消费记录、公益联名单品状态，以及后续可回看的支持反馈。
          </p>
        </div>
        <div className="overflow-hidden rounded-[1.6rem] border border-border bg-card p-3 shadow-[0_16px_36px_rgba(76,96,81,0.08)]">
          <div className="relative">
            <Image
              src="/editorial-earth.svg"
              alt="订单与绿色生活插画"
              width={1200}
              height={900}
              sizes="(max-width: 640px) 100vw, 50vw"
              className="h-44 w-full rounded-[1.3rem] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#243325]/32 to-transparent" />
          </div>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <Button asChild variant="outline" className="rounded-full bg-white/92">
          <Link href="/projects">查看公益项目</Link>
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {userOrders.map((order) => (
          <article key={order.id} className="soft-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  订单编号
                </p>
                <h2 className="mt-2 text-pretty text-[1.2rem] font-bold text-foreground">{order.id}</h2>
                <p className="mt-2 text-pretty text-sm text-foreground/70">{order.title}</p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-sm font-semibold text-primary">{order.status}</p>
                <p className="mt-2 text-[1.5rem] font-black text-primary">{order.amount}</p>
              </div>
            </div>

            <div className="mt-4 rounded-[1.2rem] bg-secondary/60 px-4 py-3 text-pretty text-sm leading-7 text-foreground/72">
              该订单后续可关联物流进度、电子票据、公益回执与减碳记录。
            </div>

            <Link
              href={`/orders/${order.id}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              查看订单详情 <span aria-hidden>→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
