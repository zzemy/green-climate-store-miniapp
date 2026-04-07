import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { getProjectBySlug, projects } from "@/lib/projects";
import { realPhotoMap } from "@/lib/real-photos";

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "项目未找到" };
  }

  return {
    title: `${project.name} | 公益项目`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="page-canvas">
      <div className="mx-auto flex max-w-[430px] flex-col px-4 py-5">
        <Button asChild variant="link" className="h-auto w-fit px-0 text-foreground/70">
          <Link href="/projects">← 返回公益项目</Link>
        </Button>

        <section className="paper-panel mt-4 rounded-[1.9rem] p-4">
          <div className="grid gap-4">
            <div className="editorial-dark rounded-[1.75rem] p-6 shadow-[0_18px_48px_rgba(79,95,77,0.18)]">
              <p className="text-sm tracking-[0.25em] uppercase text-white/70">
                Project Detail
              </p>
              <h1 className="mt-3 text-pretty text-[1.85rem] leading-[1.25] font-black">{project.name}</h1>
              <p className="mt-3 text-pretty text-sm leading-7 text-white/88">{project.description}</p>
              <p className="mt-4 text-sm font-semibold text-[#e7d8a9]">
                当前进展：{project.progress}
              </p>
            </div>

            <div className="soft-card p-3">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <Image
                  src={realPhotoMap[project.slug] ?? realPhotoMap.hero}
                  alt={`${project.name} 真实项目照片`}
                  width={1200}
                  height={900}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#1f3020]/42 to-transparent" />
                <div className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-primary">
                  真实项目进行中
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="tinted-card p-4 text-center">
                <p className="text-[1.5rem] font-black text-primary">{metric.value}</p>
                <p className="mt-2 text-[12px] leading-5 font-medium text-foreground/75">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4">
            <div className="soft-card p-5">
              <p className="section-kicker">项目意义</p>
              <p className="mt-3 text-pretty text-sm leading-7 text-foreground/72">
                在这里能看到项目去向、真实参与和阶段回执。
              </p>
            </div>
            <div className="tinted-card p-5">
              <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">继续延伸</p>
              <p className="mt-3 text-pretty text-sm leading-7 text-foreground/72">
                后续可继续补充阶段照片、合作说明和年度总结。
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
