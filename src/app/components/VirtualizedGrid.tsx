import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type VirtualizedGridRenderArgs<T> = {
  item: T;
  index: number;
};

type VirtualizedGridProps<T> = {
  items: T[];
  minItemWidth: number;
  rowHeight: number;
  gap: number;
  gridClassName?: string;
  overscanRows?: number;
  virtualizeAt?: number;
  className?: string;
  itemKey: (item: T, index: number) => string;
  renderItem: (args: VirtualizedGridRenderArgs<T>) => ReactNode;
};

type ViewportState = {
  width: number;
  top: number;
  scrollY: number;
  height: number;
};

export function VirtualizedGrid<T>({
  items,
  minItemWidth,
  rowHeight,
  gap,
  gridClassName,
  overscanRows = 2,
  virtualizeAt = 20,
  className,
  itemKey,
  renderItem
}: VirtualizedGridProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [viewport, setViewport] = useState<ViewportState>({
    width: 0,
    top: 0,
    scrollY: 0,
    height: typeof window === 'undefined' ? 0 : window.innerHeight
  });
  const shouldVirtualize = items.length >= virtualizeAt;

  const measure = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = window.requestAnimationFrame(() => {
      const node = containerRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      setViewport({
        width: rect.width,
        top: rect.top + window.scrollY,
        scrollY: window.scrollY,
        height: window.innerHeight
      });
    });
  }, []);

  useEffect(() => {
    if (!shouldVirtualize) return;

    measure();

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    const node = containerRef.current;
    if (node) observer?.observe(node);

    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [measure, shouldVirtualize]);

  if (!shouldVirtualize) {
    return (
      <div className={[className, gridClassName].filter(Boolean).join(' ')}>
        {items.map((item, index) => (
          <div key={itemKey(item, index)}>{renderItem({ item, index })}</div>
        ))}
      </div>
    );
  }

  const columns = Math.max(
    1,
    Math.floor((viewport.width + gap) / (minItemWidth + gap))
  );
  const columnWidth =
    columns === 1 ? viewport.width : (viewport.width - gap * (columns - 1)) / columns;
  const rowCount = Math.ceil(items.length / columns);
  const rowStride = rowHeight + gap;
  const totalHeight = rowCount > 0 ? rowCount * rowHeight + (rowCount - 1) * gap : 0;

  const visibleRange = useMemo(() => {
    if (viewport.width === 0 || items.length === 0) {
      return { startIndex: 0, endIndex: 0 };
    }

    const startRow = Math.max(
      0,
      Math.floor((viewport.scrollY - viewport.top) / rowStride) - overscanRows
    );
    const endRow = Math.min(
      rowCount - 1,
      Math.ceil((viewport.scrollY + viewport.height - viewport.top) / rowStride) +
        overscanRows
    );

    return {
      startIndex: startRow * columns,
      endIndex: Math.min(items.length, (endRow + 1) * columns)
    };
  }, [
    columns,
    items.length,
    overscanRows,
    rowCount,
    rowStride,
    viewport.height,
    viewport.scrollY,
    viewport.top,
    viewport.width
  ]);

  const visibleItems = items.slice(visibleRange.startIndex, visibleRange.endIndex);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height: totalHeight, position: 'relative' }}
    >
      {visibleItems.map((item, offset) => {
        const index = visibleRange.startIndex + offset;
        const row = Math.floor(index / columns);
        const column = index % columns;

        return (
          <div
            key={itemKey(item, index)}
            style={{
              height: rowHeight,
              left: column * (columnWidth + gap),
              position: 'absolute',
              top: row * rowStride,
              width: columnWidth
            }}
          >
            {renderItem({ item, index })}
          </div>
        );
      })}
    </div>
  );
}
