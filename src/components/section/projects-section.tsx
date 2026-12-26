import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <div className="flex flex-col gap-y-3 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">
              核心项目与研究
            </span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-2 items-center justify-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            实机控制、多技能 RL 与可微世界模型
          </h2>
          <p className="text-muted-foreground text-sm text-balance text-center max-w-lg">
            从闭链轮腿实机传统控制出发，推进统一多技能策略、全向倒地自起与四足可微世界模型研究；明确区分实机与仿真边界。
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {DATA.projects.map((project, id) => (
          <BlurFade
            key={project.title}
            delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            className="h-full"
          >
            <ProjectCard
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              poster={project.poster}
              badgeNote={project.badgeNote}
              links={project.links}
            />
          </BlurFade>
        ))}
      </div>
      {DATA.moreProjects.length > 0 && (
        <div className="flex flex-col gap-2 pt-1">
          <span className="text-xs font-medium text-muted-foreground">
            其他开源项目
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DATA.moreProjects.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-border rounded-xl px-4 py-3 bg-card/30 hover:bg-card/60 transition-colors flex items-start justify-between gap-2"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium leading-snug">
                      {item.title}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-[10px] h-5 px-1.5 font-medium"
                    >
                      {item.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0 mt-0.5 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
