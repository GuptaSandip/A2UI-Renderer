// src/types/a2ui.schema.ts
import { z } from 'zod';

// Recursive schema needs z.lazy() since A2UIComponent references itself via children/fields

const baseFields = { id: z.string().optional() };

export const A2UIComponentSchema: z.ZodType<any> = z.lazy(() =>
  z.discriminatedUnion('type', [
    z.object({
      ...baseFields,
      type: z.literal('container'),
      direction: z.enum(['row', 'column']).optional(),
      children: z.array(A2UIComponentSchema),
    }),
    z.object({
      ...baseFields,
      type: z.literal('card'),
      title: z.string().optional(),
      subtitle: z.string().optional(),
      children: z.array(A2UIComponentSchema),
    }),
    z.object({
      ...baseFields,
      type: z.literal('text'),
      content: z.string(),
      variant: z.enum(['heading', 'subheading', 'body', 'caption']).optional(),
    }),
    z.object({
      ...baseFields,
      type: z.literal('button'),
      label: z.string(),
      action: z.string(),
      variant: z.enum(['primary', 'secondary', 'danger']).optional(),
      disabled: z.boolean().optional(),
    }),
    z.object({
      ...baseFields,
      type: z.literal('text-field'),
      name: z.string(),
      label: z.string(),
      placeholder: z.string().optional(),
      inputType: z.enum(['text', 'email', 'number', 'password']).optional(),
      required: z.boolean().optional(),
    }),
    z.object({
      ...baseFields,
      type: z.literal('form'),
      fields: z.array(A2UIComponentSchema),
      submitLabel: z.string().optional(),
      submitAction: z.string(),
    }),
  ])
);

export const A2UIPayloadSchema = z.object({
  version: z.literal('1.0'),
  root: A2UIComponentSchema,
});

export function validateA2UIPayload(data: unknown) {
  return A2UIPayloadSchema.safeParse(data);
}