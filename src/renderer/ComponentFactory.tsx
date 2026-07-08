// src/renderer/ComponentFactory.tsx
import type { ComponentType } from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Text from '../ui/Text';
import Button from '../ui/Button';
import TextField from '../ui/TextField';
import Form from '../ui/Form';
import type { A2UIComponent } from '../types/a2ui';

/**
 * Registry pattern: maps each A2UI `type` string to the React component
 * responsible for rendering it. Adding a new component type later means
 * adding ONE line here + one file in ui/ — no changes to Renderer.tsx.
 */
export const componentRegistry: Record<
  A2UIComponent['type'],
  ComponentType<{ node: any }>
> = {
  container: Container,
  card: Card,
  text: Text,
  button: Button,
  'text-field': TextField,
  form: Form,
};

export function getComponent(type: A2UIComponent['type']) {
  return componentRegistry[type];
}