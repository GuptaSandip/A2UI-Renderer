// src/types/a2ui.ts

// ---- Leaf/atomic component prop shapes ----

export interface ContainerNode {
  type: 'container';
  id?: string;
  direction?: 'row' | 'column';
  children: A2UIComponent[];
}

export interface CardNode {
  type: 'card';
  id?: string;
  title?: string;
  subtitle?: string;
  children: A2UIComponent[];
}

export interface TextNode {
  type: 'text';
  id?: string;
  content: string;
  variant?: 'heading' | 'subheading' | 'body' | 'caption';
}

export interface ButtonNode {
  type: 'button';
  id?: string;
  label: string;
  action: string; // action name sent back via onAction
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

export interface TextFieldNode {
  type: 'text-field';
  id?: string;
  name: string; // key used in form state / submitted payload
  label: string;
  placeholder?: string;
  inputType?: 'text' | 'email' | 'number' | 'password';
  required?: boolean;
}

export interface FormNode {
  type: 'form';
  id?: string;
  fields: A2UIComponent[]; // typically TextFieldNode[], but kept generic for composition
  submitLabel?: string;
  submitAction: string; // action name fired on submit, with form values as payload
}

// ---- Discriminated union of every renderable node ----

export type A2UIComponent =
  | ContainerNode
  | CardNode
  | TextNode
  | ButtonNode
  | TextFieldNode
  | FormNode;

// ---- Top-level payload shape an "agent" sends ----

export interface A2UIPayload {
  version: '1.0';
  root: A2UIComponent;
}

// ---- Action callback contract (UI -> "agent") ----

export interface AgentAction {
  action: string;
  payload: Record<string, unknown>;
}

export type OnAction = (action: AgentAction) => void;

// ---- Type guards (used by ComponentFactory / Renderer for safety) ----

export function isA2UIComponent(node: unknown): node is A2UIComponent {
  if (typeof node !== 'object' || node === null) return false;
  const validTypes = ['container', 'card', 'text', 'button', 'text-field', 'form'];
  return validTypes.includes((node as { type?: string }).type ?? '');
}