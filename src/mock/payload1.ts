// src/mock/payload1.ts
import type { A2UIPayload } from '../types/a2ui';

// Simulates an agent responding to something like "I'm interested, contact me"
export const leadCapturePayload: A2UIPayload = {
  version: '1.0',
  root: {
    type: 'card',
    id: 'lead-capture-card',
    title: 'Let’s get in touch',
    subtitle: 'Share your details and our team will follow up shortly.',
    children: [
      {
        type: 'form',
        id: 'lead-form',
        submitAction: 'submit_lead',
        submitLabel: 'Send',
        fields: [
          {
            type: 'text-field',
            name: 'name',
            label: 'Full name',
            placeholder: 'Sandip Gupta',
            required: true,
          },
          {
            type: 'text-field',
            name: 'email',
            label: 'Email',
            placeholder: 'you@example.com',
            inputType: 'email',
            required: true,
          },
        ],
      },
    ],
  },
};