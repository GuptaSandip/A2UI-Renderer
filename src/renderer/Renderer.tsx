// src/renderer/Renderer.tsx
import { useEffect, useState } from 'react';
import type { A2UIComponent } from '../types/a2ui';
import { getComponent } from './ComponentFactory';

interface RendererProps {
  node: A2UIComponent;
}

/**
 * Recursive dispatcher. Does NOT know what a "card" or "button" is —
 * it just looks up the right component in the registry and hands it
 * the node. Composition (children) is handled by each component itself
 * calling <Renderer> again for its children, which keeps this file tiny
 * and keeps layout/behavior decisions local to each component.
 *
 * Defensive by design: a bad/unknown node type, or a component that throws
 * while rendering (e.g. missing required field), never crashes the whole
 * tree — it renders an inline error card instead so the rest of the UI
 * (and the rest of the conversation) still works.
 */
export default function Renderer({ node }: RendererProps) {
  if (!node || typeof node !== 'object' || !('type' in node)) {
    return <ErrorCard message="Malformed node: missing or invalid `type`." />;
  }

  const Component = getComponent(node.type);

  if (!Component) {
    return <ErrorCard message={`Unknown component type: "${(node as any).type}"`} />;
  }

  try {
    return <Component node={node} />;
  } catch (err) {
    return (
      <ErrorCard
        message={`Failed to render "${node.type}": ${
          err instanceof Error ? err.message : 'unknown error'
        }`}
      />
    );
  }
}

function ErrorCard({ message }: { message: string }) {
  return (
    <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
      ⚠️ {message}
    </div>
  );
}

interface RenderChildrenProps {
  children: A2UIComponent[];
  /**
   * When true, children are revealed one-by-one with a short delay + fade-in,
   * simulating an agent streaming UI updates progressively instead of the
   * whole tree appearing at once. Opt-in per usage (e.g. only the top-level
   * card enables it) so nested lists don't feel sluggish.
   */
  stream?: boolean;
  /** Delay in ms between each child reveal. Defaults to 220ms. */
  staggerMs?: number;
}

/** Helper used by container-like components (Container, Card, Form) to render children arrays. */
export function RenderChildren({ children, stream = false, staggerMs = 220 }: RenderChildrenProps) {
  if (!Array.isArray(children)) {
    return <ErrorCard message="Expected an array of child components." />;
  }

  const [visibleCount, setVisibleCount] = useState(stream ? 0 : children.length);

  useEffect(() => {
    if (!stream) {
      setVisibleCount(children.length);
      return;
    }

    setVisibleCount(0);
    const timers: ReturnType<typeof setTimeout>[] = [];

    children.forEach((_, i) => {
      const t = setTimeout(() => setVisibleCount((c) => Math.max(c, i + 1)), i * staggerMs);
      timers.push(t);
    });

    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stream, staggerMs, children.length]);

  return (
    <>
      {children.slice(0, visibleCount).map((child, i) => (
        <div key={child?.id ?? i} className={stream ? 'animate-[fadeIn_0.3s_ease-in]' : undefined}>
          <Renderer node={child} />
        </div>
      ))}
    </>
  );
}