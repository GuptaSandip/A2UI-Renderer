// src/mock/payload2.ts
import type { A2UIPayload } from '../types/a2ui';

// Simulates an agent responding to something like "yes, confirm my order"
export const confirmationPayload: A2UIPayload = {
  version: '1.0',
  root: {
    type: 'card',
    id: 'confirmation-card',
    title: 'Confirm your request',
    children: [
      {
        type: 'text',
        content: 'We found a matching slot for tomorrow at 5:00 PM IST. Shall we proceed?',
        variant: 'body',
      },
      {
        type: 'container',
        direction: 'row',
        children: [
          {
            type: 'button',
            label: 'Confirm',
            action: 'confirm_slot',
            variant: 'primary',
          },
          {
            type: 'button',
            label: 'Cancel',
            action: 'cancel_slot',
            variant: 'secondary',
          },
        ],
      },
    ],
  },
};