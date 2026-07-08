// src/ui/Text.tsx
import type { TextNode } from '../types/a2ui';

const variantClasses: Record<NonNullable<TextNode['variant']>, string> = {
  heading: 'text-2xl font-bold text-gray-900',
  subheading: 'text-lg font-semibold text-gray-800',
  body: 'text-base text-gray-700',
  caption: 'text-sm text-gray-500',
};

export default function Text({ node }: { node: TextNode }) {
  const classes = variantClasses[node.variant ?? 'body'];
  return <p className={classes}>{node.content}</p>;
}