"use client";

import mermaid from "mermaid";
import React from "react";

type Props = {
  code: string;
  className?: string;
  caption?: string;
};

let mermaidInitialized = false;

function ensureMermaidInit() {
  if (mermaidInitialized) return;
  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    securityLevel: "strict",
    themeVariables: {
      primaryColor: "#2563eb",
      primaryTextColor: "#0f172a",
      primaryBorderColor: "#1d4ed8",
      lineColor: "#94a3b8",
      fontFamily:
        'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial',
      clusterBkg: "#ffffff",
      clusterBorder: "#e2e8f0",
    },
    flowchart: { curve: "basis" },
    sequence: { actorFontSize: 13, messageFontSize: 13 },
  });
  mermaidInitialized = true;
}

export function MermaidDiagram({ code, className, caption }: Props) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    ensureMermaidInit();

    async function run() {
      try {
        setError(null);
        const id = `mmd-${Math.random().toString(36).slice(2)}`;
        const { svg } = await mermaid.render(id, code);
        if (cancelled) return;
        if (containerRef.current) containerRef.current.innerHTML = svg;
      } catch (e) {
        if (cancelled) return;
        setError("다이어그램을 렌더링하지 못했습니다. Mermaid 문법을 확인해주세요.");
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [code]);

  return (
    <div className={className}>
      <div
        className="rounded-xl border bg-card p-4 shadow-sm"
        aria-label="mermaid-diagram"
      >
        {error ? (
          <div className="text-sm text-destructive">{error}</div>
        ) : (
          <div ref={containerRef} />
        )}
      </div>
      {caption ? (
        <div className="mt-2 text-xs text-muted-foreground">{caption}</div>
      ) : null}
    </div>
  );
}

