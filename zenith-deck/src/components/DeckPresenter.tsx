"use client";

import * as React from "react";

import { MermaidDiagram } from "@/components/MermaidDiagram";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { DeckSlide } from "@/lib/deck";

type Props = {
  slides: DeckSlide[];
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function DeckPresenter({ slides }: Props) {
  const [idx, setIdx] = React.useState(0);
  const slide = slides[idx];

  const go = React.useCallback(
    (nextIdx: number) => setIdx(clamp(nextIdx, 0, Math.max(0, slides.length - 1))),
    [slides.length],
  );

  const next = React.useCallback(() => go(idx + 1), [go, idx]);
  const prev = React.useCallback(() => go(idx - 1), [go, idx]);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      }
      if (e.key === "Home") {
        e.preventDefault();
        go(0);
      }
      if (e.key === "End") {
        e.preventDefault();
        go(slides.length - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown, { passive: false });
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, next, prev, slides.length]);

  if (!slide) return null;

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-blue-600 text-white hover:bg-blue-600">
              {slide.tabLabel}
            </Badge>
            <Badge variant="outline">
              {idx + 1} / {slides.length}
            </Badge>
            {(slide.badges ?? []).slice(0, 3).map((b) => (
              <Badge key={b.label} variant={b.variant ?? "outline"}>
                {b.label}
              </Badge>
            ))}
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
              {slide.title}
            </h2>
            {slide.subtitle ? (
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground md:text-base">
                {slide.subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={prev} disabled={idx === 0}>
            이전 (←)
          </Button>
          <Button variant="outline" onClick={next} disabled={idx === slides.length - 1}>
            다음 (→)
          </Button>
          <Button
            onClick={() => window.open("/print", "_blank", "noreferrer")}
          >
            인쇄/PDF
          </Button>
        </div>
      </div>

      <Separator className="my-6" />

      {/* 16:9 slide canvas */}
      <div className="mx-auto w-full max-w-6xl">
        <div className="relative w-full overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-200" />

          <div className="p-4 md:p-6">
            <div className="aspect-[16/9] w-full">
              <div className="flex h-full flex-col gap-4">
                <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-[1.35fr_0.65fr]">
                  <div className="min-h-0">
                    <div className="grid gap-3">
                      {slide.mermaid.map((m, mIdx) => (
                        <MermaidDiagram
                          key={`${slide.id}-m-${mIdx}`}
                          code={m.code}
                          caption={m.caption}
                          className="h-full"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="min-h-0">
                    {slide.cards?.length ? (
                      <div className="grid gap-3">
                        {slide.cards.slice(0, 6).map((c) => (
                          <Card key={`${slide.id}-${c.title}`} className="shadow-none">
                            <CardHeader className="pb-2">
                              {c.kicker ? (
                                <div className="text-xs font-semibold text-blue-700">
                                  {c.kicker}
                                </div>
                              ) : null}
                              <CardTitle className="text-sm">{c.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-xs leading-5 text-muted-foreground">
                              {c.body}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <Card className="h-full shadow-none">
                        <CardHeader>
                          <CardTitle className="text-sm">요약</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                          이 슬라이드는 다이어그램 중심으로 구성되었습니다.
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div>단축키: ←/→, PageUp/Down, Space, Home/End</div>
                  <div>Zenith Renewal • Architecture Visualization</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Small thumbnail row (quick jump) */}
        <div className="mt-4 flex flex-wrap gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => go(i)}
              className={[
                "rounded-full border px-3 py-1 text-xs transition",
                i === idx
                  ? "border-blue-200 bg-blue-50 text-blue-900"
                  : "bg-card text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {s.tabLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

