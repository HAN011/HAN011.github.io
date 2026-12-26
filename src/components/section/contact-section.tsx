import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-8 sm:p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">联系我</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
          欢迎交流实习与技术合作
        </h2>
        <p className="mx-auto max-w-lg text-sm sm:text-base text-muted-foreground text-balance">
          目前正在寻找国内具身智能公司的实习机会（轮腿 / 双足运控、强化学习与
          sim-to-real）。欢迎通过邮件联系，或在 GitHub 查看代码与仿真演示。
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Icons.email className="size-4" />
            {DATA.contact.email}
          </Link>
          <Link
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            <Icons.github className="size-4" />
            github.com/HAN011
          </Link>
        </div>
      </div>
    </div>
  );
}
