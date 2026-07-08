// src/ui/Container.tsx
import type { ContainerNode } from '../types/a2ui';
import { RenderChildren } from '../renderer/Renderer';

export default function Container({ node }: { node: ContainerNode }) {
  const flexDirection = node.direction === 'row' ? 'flex-row' : 'flex-col';
  return (
    <div className={`flex ${flexDirection} gap-3`}>
      <RenderChildren children={node.children} />
    </div>
  );
}