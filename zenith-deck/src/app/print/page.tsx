"use client";

import { MermaidDiagram } from "@/components/MermaidDiagram";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { deckSlides } from "@/lib/deck";

export default function PrintPage() {
  return (
    <div className="print-deck min-h-screen bg-white text-foreground">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 print:px-0 print:py-0">
        <div className="mb-6 flex items-end justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Zenith 시스템 리뉴얼 방향 (인쇄/PDF)
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              브라우저 인쇄 기능으로 PDF 저장하세요. (권장: 배율 100%, 여백 최소)
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white"
          >
            인쇄하기
          </button>
        </div>

        <div className="grid gap-8 print:gap-0">
          {deckSlides.map((s, idx) => (
            <section
              key={s.id}
              className="print-slide rounded-2xl border bg-white p-6 shadow-sm print:rounded-none print:border-0 print:p-0 print:shadow-none"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge className="bg-blue-600 text-white hover:bg-blue-600">
                  {s.tabLabel}
                </Badge>
                <Badge variant="outline">
                  {idx + 1} / {deckSlides.length}
                </Badge>
                {(s.badges ?? []).slice(0, 3).map((b) => (
                  <Badge key={b.label} variant={b.variant ?? "outline"}>
                    {b.label}
                  </Badge>
                ))}
              </div>

              <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
              {s.subtitle ? (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {s.subtitle}
                </p>
              ) : null}

              <div className="mt-5 grid gap-4">
                {s.mermaid.map((m, mIdx) => (
                  <MermaidDiagram
                    key={`${s.id}-m-${mIdx}`}
                    code={m.code}
                    caption={m.caption}
                  />
                ))}
              </div>

              {s.cards?.length ? (
                <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {s.cards.map((c) => (
                    <Card key={`${s.id}-${c.title}`} className="shadow-none">
                      <CardHeader className="pb-3">
                        {c.kicker ? (
                          <div className="text-xs font-semibold text-blue-700">
                            {c.kicker}
                          </div>
                        ) : null}
                        <CardTitle className="text-base">{c.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm leading-6 text-muted-foreground">
                        {c.body}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

