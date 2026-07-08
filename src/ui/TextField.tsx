// src/ui/TextField.tsx
import { createContext, useContext } from 'react';
import type { TextFieldNode } from '../types/a2ui';

// Local context just for form field values — scoped to whichever <Form> renders these fields.
// Keeps TextField dumb/reusable: it doesn't know about the whole form, only its own name/value/onChange.
export interface FormFieldContextValue {
  values: Record<string, string>;
  setValue: (name: string, value: string) => void;
}

export const FormFieldContext = createContext<FormFieldContextValue | null>(null);

export default function TextField({ node }: { node: TextFieldNode }) {
  const ctx = useContext(FormFieldContext);

  if (!ctx) {
    // TextField used outside a <Form> — render as uncontrolled fallback
    return (
      <label className="flex flex-col gap-1 text-sm text-gray-700">
        <span>
          {node.label}
          {node.required && <span className="text-red-500"> *</span>}
        </span>
        <input
          type={node.inputType ?? 'text'}
          placeholder={node.placeholder}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </label>
    );
  }

  const { values, setValue } = ctx;

  return (
    <label className="flex flex-col gap-1 text-sm text-gray-700">
      <span>
        {node.label}
        {node.required && <span className="text-red-500"> *</span>}
      </span>
      <input
        type={node.inputType ?? 'text'}
        placeholder={node.placeholder}
        required={node.required}
        value={values[node.name] ?? ''}
        onChange={(e) => setValue(node.name, e.target.value)}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
    </label>
  );
}