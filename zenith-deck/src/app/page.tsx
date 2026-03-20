import { MermaidDiagram } from "@/components/MermaidDiagram";
import { DeckPresenter } from "@/components/DeckPresenter";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { deckSlides } from "@/lib/deck";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/35">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            SaaS Strategy Deck • Architecture-first
          </div>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Zenith 시스템 리뉴얼 방향
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">
                PRD 기반으로 생성된 전략 발표 자료(한글). 구조/권한/워크플로를
                중심으로 시스템 아키텍처를 시각화합니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Blue · Gray</Badge>
              <Badge variant="outline">Accent: Green/Orange</Badge>
              <Badge variant="secondary">10 Slides</Badge>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="mb-8">
          <DeckPresenter slides={deckSlides} />
        </div>

        <Separator className="my-8" />

        <Tabs defaultValue={deckSlides[0]?.id ?? "s1"} className="w-full">
          <div className="grid gap-6 md:grid-cols-[320px_1fr]">
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="text-base">슬라이드</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[520px] px-4 pb-4">
                  <TabsList className="grid h-auto w-full grid-cols-1 gap-2 bg-transparent p-0">
                    {deckSlides.map((s) => (
                      <TabsTrigger
                        key={s.id}
                        value={s.id}
                        className="justify-start rounded-lg border bg-card px-3 py-2 text-left shadow-sm data-[state=active]:border-blue-200 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-900"
                      >
                        <div className="flex w-full items-center justify-between gap-3">
                          <span className="text-sm font-medium">
                            {s.tabLabel}
                          </span>
                          <span className="truncate text-xs text-muted-foreground">
                            {s.title}
                          </span>
                        </div>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </ScrollArea>
              </CardContent>
            </Card>

            <div className="min-w-0">
              {deckSlides.map((s) => (
                <TabsContent key={s.id} value={s.id} className="m-0">
                  <Card>
                    <CardHeader className="gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className="bg-blue-600 text-white hover:bg-blue-600">
                          {s.tabLabel}
                        </Badge>
                        {(s.badges ?? []).map((b) => (
                          <Badge key={b.label} variant={b.variant ?? "outline"}>
                            {b.label}
                          </Badge>
                        ))}
                      </div>
                      <div>
                        <CardTitle className="text-xl md:text-2xl">
                          {s.title}
                        </CardTitle>
                        {s.subtitle ? (
                          <p className="mt-2 text-sm leading-6 text-muted-foreground md:text-base">
                            {s.subtitle}
                          </p>
                        ) : null}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid gap-4">
                        {s.mermaid.map((m, idx) => (
                          <MermaidDiagram
                            key={`${s.id}-${idx}`}
                            code={m.code}
                            caption={m.caption}
                          />
                        ))}
                      </div>

                      {s.cards?.length ? (
                        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                          {s.cards.map((c) => (
                            <Card
                              key={`${s.id}-${c.title}`}
                              className="shadow-sm"
                            >
                              <CardHeader className="pb-3">
                                {c.kicker ? (
                                  <div className="text-xs font-semibold text-blue-700">
                                    {c.kicker}
                                  </div>
                                ) : null}
                                <CardTitle className="text-base">
                                  {c.title}
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="text-sm leading-6 text-muted-foreground">
                                {c.body}
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : null}
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
