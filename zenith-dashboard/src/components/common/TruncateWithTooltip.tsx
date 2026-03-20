import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface TruncateWithTooltipProps {
  text: string;
  className?: string;
}

/**
 * Renders text with ellipsis when overflowing.
 * Shows tooltip on hover only when text is actually truncated.
 */
export function TruncateWithTooltip({ text, className = '' }: TruncateWithTooltipProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      setIsTruncated(el.scrollWidth > el.clientWidth);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  const handleMouseEnter = () => {
    if (ref.current && isTruncated && text) {
      const rect = ref.current.getBoundingClientRect();
      setTooltipPos({ x: rect.left, y: rect.bottom + 4 });
    }
  };

  const handleMouseLeave = () => {
    setTooltipPos(null);
  };

  const tooltipEl = tooltipPos && (
    <div
      className="fixed z-[100] max-w-md px-2.5 py-2 text-xs text-white bg-z-blue-50 rounded shadow-lg whitespace-normal break-words leading-relaxed"
      style={{ left: tooltipPos.x, top: tooltipPos.y }}
    >
      {text}
    </div>
  );

  return (
    <span
      className={`block min-w-0 ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span ref={ref} className="block truncate">
        {text}
      </span>
      {tooltipEl && createPortal(tooltipEl, document.body)}
    </span>
  );
}
