// src/mock/agent.ts
import type { A2UIPayload } from '../types/a2ui';
import { leadCapturePayload } from './payload1';
import { confirmationPayload } from './payload2';

/**
 * Stand-in for a real AI agent. In production this would be an LLM call
 * (e.g. Groq / OpenRouter) prompted to return A2UI JSON matching our schema.
 * For this assignment we simulate that with simple keyword routing so the
 * renderer can be demoed with 2+ distinct payloads.
 */
export function getAgentResponse(userMessage: string): A2UIPayload {
  const msg = userMessage.toLowerCase();

  if (msg.includes('contact') || msg.includes('interested') || msg.includes('lead')) {
    return leadCapturePayload;
  }

  if (msg.includes('confirm') || msg.includes('book') || msg.includes('slot')) {
    return confirmationPayload;
  }

  // Demo path: intentionally malformed payload to showcase Zod validation +
  // graceful error handling instead of crashing the renderer.
  if (msg.includes('broken') || msg.includes('malformed') || msg.includes('error')) {
    return {
      version: '1.0',
      root: {
        // @ts-expect-error deliberately invalid type to trigger schema validation failure
        type: 'unsupported-widget',
        children: [],
      },
    };
  }

  // Default fallback response
  return confirmationPayload;
}