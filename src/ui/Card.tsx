// src/ui/Card.tsx
import type { CardNode } from '../types/a2ui';
import { RenderChildren } from '../renderer/Renderer';

export default function Card({ node }: { node: CardNode }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {node.title && (
        <h3 className="text-lg font-semibold text-gray-900">{node.title}</h3>
      )}
      {node.subtitle && (
        <p className="mb-2 text-sm text-gray-500">{node.subtitle}</p>
      )}
      <div className="flex flex-col gap-2">
        <RenderChildren children={node.children} stream />
      </div>
    </div>
  );
}