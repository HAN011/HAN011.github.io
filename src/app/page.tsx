/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import HackathonsSection from "@/components/section/hackathons-section";
import PapersSection from "@/components/section/papers-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { Icons } from "@/components/icons";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full space-y-6">
          <div className="gap-4 gap-y-6 flex flex-col md:flex-row md:items-center justify-between">
            <div className="gap-2.5 flex flex-col order-2 md:order-1 flex-1 min-w-0">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 w-fit">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  {DATA.roleBadge}
                </div>
              </BlurFade>
              <BlurFadeText
                delay={BLUR_FADE_DELAY * 1.5}
                className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`你好，我是${DATA.name}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[620px] text-sm sm:text-base md:text-lg leading-relaxed"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2.5}>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Link
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <Icons.github className="size-3.5" />
                    GitHub
                  </Link>
                  <Link
                    href={`mailto:${DATA.contact.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <Icons.email className="size-3.5" />
                    {DATA.contact.email}
                  </Link>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <ArrowDown className="size-3.5" />
                    核心项目
                  </a>
                </div>
              </BlurFade>
            </div>
            <BlurFade
              delay={BLUR_FADE_DELAY}
              className="order-1 md:order-2 shrink-0"
            >
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage
                  alt={`${DATA.name} (${DATA.handle})`}
                  src={DATA.avatarUrl}
                />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold tracking-tight">个人概况</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans text-sm sm:text-base leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {DATA.education.map((edu, index) => (
              <BlurFade
                key={edu.school}
                delay={BLUR_FADE_DELAY * 4.5 + index * 0.05}
              >
                <Link
                  href={edu.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-3 rounded-xl border border-border bg-card/50 p-4 hover:bg-card hover:ring-1 hover:ring-border transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="size-10 shrink-0 rounded-xl border border-border bg-muted/70 flex items-center justify-center text-[11px] font-mono font-semibold tracking-tight text-foreground/85">
                        {edu.logoLabel}
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <div className="flex items-center gap-1.5 font-semibold text-sm sm:text-base leading-tight">
                          <span>{edu.school}</span>
                          <ArrowUpRight
                            className="size-3.5 text-muted-foreground opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                            aria-hidden
                          />
                        </div>
                        <span className="text-xs sm:text-sm text-muted-foreground">
                          {edu.degree}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="text-[11px] font-medium px-2 py-0.5 shrink-0"
                    >
                      {edu.stage}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-2.5 border-t border-border/60 text-xs">
                    <span className="font-medium text-foreground/85">
                      {edu.highlight}
                    </span>
                    <span className="tabular-nums text-muted-foreground">
                      {edu.dateLabel}
                    </span>
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <ProjectsSection />
        </BlurFade>
      </section>

      <section id="papers">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <PapersSection />
        </BlurFade>
      </section>

      <section id="experience">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <h2 className="text-xl font-bold tracking-tight">
              科研与竞赛项目经历
            </h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <h2 className="text-xl font-bold tracking-tight">专业技能</h2>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3">
            {DATA.skillGroups.map((group, idx) => (
              <BlurFade
                key={group.label}
                delay={BLUR_FADE_DELAY * 12.5 + idx * 0.04}
              >
                <div className="border border-border rounded-xl p-4 bg-card/40 flex flex-col gap-2.5">
                  <span className="text-xs font-semibold text-foreground/80">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge
                        key={item}
                        variant="outline"
                        className="text-xs font-medium px-2.5 py-0.5 bg-background"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="awards">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection />
        </BlurFade>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 15}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
