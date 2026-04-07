import Image from "next/image";
import Link from "next/link";

import { projects } from "@/lib/projects";
import { realPhotoMap } from "@/lib/real-photos";
import { supportRoutes } from "@/lib/products";

export function ProjectList() {
  return (
    <section className="paper-panel rounded-[1.9rem] p-4">
      <div className="grid gap-5">
        <div>
          <p className="section-kicker">Projects</p>
          <h1 className="section-title">公益项目</h1>
          <p className="section-copy">
            看看每一笔订单会流向哪里。
          </p>
        </div>
        <div className="overflow-hidden rounded-[1.7rem] border border-border bg-card p-3 shadow-[0_16px_36px_rgba(76,96,81,0.08)]">
          <div className="relative">
            <Image
              src="/covers/hero-home.svg"
              alt="社区与公益主题插画"
              width={1200}
              height={900}
              sizes="(max-width: 640px) 100vw, 50vw"
              className="aspect-[16/10] w-full rounded-[1.25rem] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#233223]/35 to-transparent" />
            <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-primary">
              长期公益合作
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        <div className="tinted-card p-5">
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
            订单去向说明
          </p>
          <p className="mt-3 text-sm leading-6 text-foreground/72">
            每类商品会优先连接一个公益方向。先知道这条映射关系，再决定买什么，会更容易建立信任。
          </p>
          <div className="mt-4 grid gap-2">
            {supportRoutes.map((route) => (
              <div
                key={route.category}
                className="rounded-[1.15rem] border border-border/70 bg-white/92 px-4 py-3"
              >
                <p className="text-sm font-semibold text-foreground">
                  {route.category} → {route.projectName}
                </p>
                <p className="mt-1 text-xs leading-5 text-foreground/62">
                  {route.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {projects.map((project) => (
          <article key={project.slug} className="soft-card p-4 transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(76,96,81,0.10)]">
            <div className="relative overflow-hidden rounded-[1.25rem] border border-border bg-secondary/55">
              <Image
                src={realPhotoMap[project.slug] ?? realPhotoMap.hero}
                alt={`${project.name} 真实项目照片`}
                width={1200}
                height={900}
                sizes="(max-width: 640px) 100vw, 33vw"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="paper-note absolute left-3 top-3">项目进展</div>
              <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#273827]/28 to-transparent" />
            </div>

            <h2 className="mt-4 text-pretty text-[1.35rem] leading-[1.35] font-bold text-foreground">{project.name}</h2>
            <p className="mt-2 text-sm font-medium text-primary">{project.progress}</p>
            <p className="mt-3 line-clamp-2 text-pretty text-sm leading-7 text-foreground/70">{project.description}</p>

            <div className="mt-4 rounded-[1.15rem] bg-secondary/60 px-4 py-3 text-pretty text-sm leading-6 text-foreground/72">
              进入详情可继续看项目进展与阶段回执。
            </div>

            <Link
              href={`/projects/${project.slug}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              查看项目详情 <span aria-hidden>→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
