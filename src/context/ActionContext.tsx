// src/context/ActionContext.tsx
import { createContext, useContext } from 'react';
import type { OnAction } from '../types/a2ui';

const noop: OnAction = () => {
  // eslint-disable-next-line no-console
  console.warn('ActionContext: no onAction handler provided');
};

export const ActionContext = createContext<OnAction>(noop);

export function useAction(): OnAction {
  return useContext(ActionContext);
}