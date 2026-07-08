// src/ui/Form.tsx
import { useReducer } from 'react';
import type { FormNode } from '../types/a2ui';
import { RenderChildren } from '../renderer/Renderer';
import { useAction } from '../context/ActionContext';
import { FormFieldContext } from './TextField';

type FieldState = Record<string, string>;
type FieldAction = { name: string; value: string };

function fieldReducer(state: FieldState, action: FieldAction): FieldState {
  return { ...state, [action.name]: action.value };
}

export default function Form({ node }: { node: FormNode }) {
  const [values, dispatch] = useReducer(fieldReducer, {} as FieldState);
  const onAction = useAction();

  const setValue = (name: string, value: string) => dispatch({ name, value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAction({ action: node.submitAction, payload: values });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <FormFieldContext.Provider value={{ values, setValue }}>
        <RenderChildren children={node.fields} />
      </FormFieldContext.Provider>
      <button
        type="submit"
        className="mt-1 self-start rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        {node.submitLabel ?? 'Submit'}
      </button>
    </form>
  );
}