// src/ui/Button.tsx
import type { ButtonNode } from '../types/a2ui';
import { useAction } from '../context/ActionContext';

const variantClasses: Record<NonNullable<ButtonNode['variant']>, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

export default function Button({ node }: { node: ButtonNode }) {
  const onAction = useAction();
  const classes = variantClasses[node.variant ?? 'primary'];

  return (
    <button
      type="button"
      disabled={node.disabled}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${classes}`}
      onClick={() => onAction({ action: node.action, payload: {} })}
    >
      {node.label}
    </button>
  );
}