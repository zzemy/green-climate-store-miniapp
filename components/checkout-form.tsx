"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function CheckoutForm() {
  const [name, setName] = useState("绿色行动伙伴");
  const [phone, setPhone] = useState("13800000000");
  const [address, setAddress] = useState("上海市静安区绿色路 88 号");
  const [note, setNote] = useState("请尽量使用环保包装。");

  return (
    <section className="soft-card p-5">
      <p className="section-kicker">配送与备注</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground/75">联系人</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-11 rounded-2xl border border-border bg-[#fafbf7] px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground/75">联系电话</span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="h-11 rounded-2xl border border-border bg-[#fafbf7] px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </label>
      </div>

      <label className="mt-4 flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground/75">收货地址</span>
        <input
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          className="h-11 rounded-2xl border border-border bg-[#fafbf7] px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
      </label>

      <label className="mt-4 flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground/75">订单备注</span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className="min-h-28 rounded-2xl border border-border bg-[#fafbf7] px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
      </label>

      <div className="mt-5 rounded-[1.3rem] bg-secondary/70 p-4 text-sm leading-7 text-foreground/75">
        提示：后续这里可接入地址簿、发票、配送方式、公益附言与支付方式选择。
      </div>

      <Button variant="outline" className="mt-5 rounded-full bg-white/92">
        保存结算信息
      </Button>
    </section>
  );
}
