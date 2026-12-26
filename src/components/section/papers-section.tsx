import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Award, FileText } from "lucide-react";
import Link from "next/link";

const toneClass: Record<"amber" | "blue" | "emerald", string> = {
  amber:
    "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  blue: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  emerald:
    "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

const statusLabel: Record<string, string> = {
  "In Preparation": "拟投 · In Prep",
  "Under Review": "审稿中 · Under Review",
  Granted: "已授权 · Granted",
};

export default function PapersSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <div className="flex flex-col gap-y-3 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">
              论文与专利
            </span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <p className="text-muted-foreground text-sm text-balance text-center max-w-lg">
          按当前真实进度标注（审稿中 / 已授权）。
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {DATA.papers.map((item) => (
          <div
            key={item.title}
            className="border border-border rounded-xl p-4 sm:p-5 bg-card/50 flex flex-col gap-2 hover:ring-1 hover:ring-border transition-all"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {item.status === "Granted" ? (
                  <Award className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <FileText className="size-4 text-muted-foreground shrink-0" />
                )}
                <Badge
                  variant="outline"
                  className={`text-[11px] font-medium ${toneClass[item.statusTone]}`}
                >
                  {statusLabel[item.status] ?? item.status}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {item.role}
                </span>
              </div>
              {item.href && (
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                >
                  代码仓库
                  <ArrowUpRight className="size-3.5" />
                </Link>
              )}
            </div>
            <h3 className="font-semibold text-sm sm:text-base leading-snug">
              {item.title}
            </h3>
            <p className="text-xs font-medium text-foreground/80">
              {item.venue}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {item.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
