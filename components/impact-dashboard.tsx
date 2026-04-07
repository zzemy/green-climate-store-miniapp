import Image from "next/image";
import Link from "next/link";

import { impactProjects, impactStats } from "@/lib/products";

const impactCovers = [
  "/covers/notebook.svg",
  "/covers/cycling-sticker.svg",
  "/covers/gift-set.svg",
] as const;

export function ImpactDashboard() {
  return (
    <section id="impact" className="mt-6 grid gap-4">
      <div className="grid gap-4">
        <div className="editorial-dark rounded-[1.75rem] p-6 shadow-[0_18px_48px_rgba(79,95,77,0.18)]">
          <p className="text-sm tracking-[0.2em] uppercase text-white/70">
            Impact
          </p>
          <h3 className="mt-3 text-pretty text-[1.65rem] leading-[1.35] font-bold">
            把公益成效做成用户看得见、愿意相信的反馈
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/84">
            不只展示减碳数字，也把项目支持流向、合作进展与用户参与成果一起讲清楚，强化信任感与参与感。
          </p>
          <Link
            href="/projects"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#e7f0df]"
          >
            查看全部公益项目 <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {impactStats.map((item) => (
            <div key={item.label} className="soft-card p-4 text-center">
              <p className="text-[1.6rem] font-black text-primary">{item.value}</p>
              <p className="mt-2 text-[12px] font-medium leading-5 text-foreground/75">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {impactProjects.map((project, index) => (
          <article key={project.name} className="soft-card overflow-hidden p-4">
            <div className="relative overflow-hidden rounded-[1.2rem] border border-border bg-secondary/55">
              <Image
                src={impactCovers[index] ?? "/covers/notebook.svg"}
                alt={`${project.name} 公益项目插画封面`}
                width={1200}
                height={900}
                sizes="(max-width: 640px) 100vw, 33vw"
                className="h-36 w-full object-cover"
              />
              <div className="paper-note absolute left-3 top-3">项目进展</div>
            </div>
            <h4 className="mt-4 text-pretty text-lg font-bold leading-7 text-foreground">
              {project.name}
            </h4>
            <p className="mt-2 text-sm font-medium text-primary">
              {project.progress}
            </p>
            <p className="mt-3 text-sm leading-7 text-foreground/70">
              {project.description}
            </p>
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
