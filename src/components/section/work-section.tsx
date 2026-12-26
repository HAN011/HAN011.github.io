"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WorkSection() {
  return (
    <Accordion type="multiple" className="w-full grid gap-4">
      {DATA.experience.map((item) => (
        <AccordionItem
          key={item.company}
          value={item.company}
          className="w-full border border-border rounded-xl px-4 py-3.5 bg-card/40"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-x-3 justify-between w-full text-left">
              <div className="flex items-start sm:items-center gap-x-3 flex-1 min-w-0">
                <div className="size-9 md:size-10 border rounded-full shadow-xs ring-2 ring-border bg-muted flex items-center justify-center text-[11px] font-mono font-semibold text-foreground/80 flex-none">
                  {item.logoLabel}
                </div>
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold text-sm sm:text-base leading-snug flex items-center gap-1.5 flex-wrap">
                    <span>{item.company}</span>
                    <span className="relative inline-flex items-center w-3.5 h-3.5 shrink-0">
                      <ChevronRight
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-70",
                          "group-data-[state=open]:opacity-0"
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-0",
                          "group-data-[state=open]:opacity-100"
                        )}
                      />
                    </span>
                  </div>
                  <div className="font-sans text-xs sm:text-sm text-muted-foreground">
                    {item.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground sm:text-right flex-none ml-12 sm:ml-0">
                <span>
                  {item.start} – {item.end}
                </span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-3 pb-0 ml-4 sm:ml-12 md:ml-13 text-xs sm:text-sm text-muted-foreground">
            <ul className="list-disc pl-4 space-y-1.5 leading-relaxed">
              {item.highlights.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
