import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { DATA } from "@/data/resume";
import {
  Timeline,
  TimelineItem,
  TimelineConnectItem,
} from "@/components/timeline";
import { Trophy } from "lucide-react";

export default function HackathonsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6 w-full overflow-hidden">
      <div className="flex flex-col gap-y-3 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">
              获奖与荣誉
            </span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
      </div>
      <Timeline className="px-0">
        {DATA.awards.map((award) => (
          <TimelineItem
            key={award.title + award.dates}
            className="w-full flex items-start justify-between gap-4 sm:gap-6"
          >
            <TimelineConnectItem className="flex items-start justify-center">
              <div className="size-9 bg-card z-10 shrink-0 border rounded-full shadow-xs ring-2 ring-border flex items-center justify-center text-muted-foreground">
                <Trophy className="size-4" />
              </div>
            </TimelineConnectItem>
            <div className="flex flex-1 flex-col justify-start gap-1.5 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-sm sm:text-base leading-snug">
                  {award.title}
                </h3>
                <time className="text-xs tabular-nums text-muted-foreground">
                  {award.dates}
                </time>
              </div>
              <p className="text-xs font-medium text-foreground/80">
                {award.location}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed wrap-break-word">
                {award.description}
              </p>
              {award.links && award.links.length > 0 && (
                <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                  {award.links.map((link, idx) => (
                    <Link
                      href={link.href}
                      key={idx}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Badge className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground">
                        {link.icon}
                        {link.title}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
