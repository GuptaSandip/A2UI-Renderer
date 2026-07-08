// src/App.tsx
import { useState } from 'react';
import Renderer from './renderer/Renderer';
import { ActionContext } from './context/ActionContext';
import { getAgentResponse } from './mock/agent';
import { validateA2UIPayload } from './types/a2ui.schema';
import type { A2UIComponent, AgentAction } from './types/a2ui';

interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  text?: string; // for user messages
  uiNode?: A2UIComponent; // for agent A2UI responses
  validationError?: string; // set when the agent payload fails schema validation
  resolvedText?: string; // when set, replaces uiNode after an action fires on it
}

function describeAction(action: AgentAction): string {
  switch (action.action) {
    case 'confirm_slot':
      return 'Slot confirmed.';
    case 'cancel_slot':
      return 'Request cancelled.';
    case 'submit_lead':
      return `Thanks${action.payload.name ? `, ${action.payload.name}` : ''} — we'll be in touch shortly.`;
    default:
      return `Action "${action.action}" completed.`;
  }
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [log, setLog] = useState<string[]>([]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text: input,
    };

    const agentPayload = getAgentResponse(input);
    const validation = validateA2UIPayload(agentPayload);

    const agentMsg: ChatMessage = validation.success
      ? { id: crypto.randomUUID(), role: 'agent', uiNode: validation.data.root }
      : {
          id: crypto.randomUUID(),
          role: 'agent',
          validationError: validation.error.issues
            .map((i) => `${i.path.join('.')}: ${i.message}`)
            .join('; '),
        };

    setMessages((prev) => [...prev, userMsg, agentMsg]);
    setInput('');
  };

  // Fires when a button/form inside a specific agent message triggers an action.
  // Simulates the agent streaming back a new, simpler UI state in response —
  // the interactive card collapses into a short confirmation line.
  const handleActionForMessage = (messageId: string) => (action: AgentAction) => {
    setLog((prev) => [
      ...prev,
      `Action received: ${action.action} — payload: ${JSON.stringify(action.payload)}`,
    ]);

    const friendlyText = describeAction(action);

    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, uiNode: undefined, resolvedText: friendlyText } : m))
    );
  };

  return (
    <div className="mx-auto flex h-screen max-w-2xl flex-col gap-4 p-6">
        <h1 className="text-xl font-bold text-gray-900">A2UI Renderer Demo</h1>

        <div className="flex-1 space-y-4 overflow-y-auto rounded-lg border border-gray-200 p-4">
          {messages.length === 0 && (
            <p className="text-sm text-gray-400">
              Try typing "I'm interested, contact me" or "confirm my slot"
            </p>
          )}

          {messages.map((msg) =>
            msg.role === 'user' ? (
              <div key={msg.id} className="ml-auto w-fit rounded-lg bg-blue-600 px-3 py-2 text-sm text-white">
                {msg.text}
              </div>
            ) : (
              <div key={msg.id} className="w-full max-w-md">
                {msg.validationError ? (
                  <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                    ⚠️ Agent sent an invalid A2UI payload: {msg.validationError}
                  </div>
                ) : msg.resolvedText ? (
                  <div className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
                    {msg.resolvedText}
                  </div>
                ) : (
                  msg.uiNode && (
                    <ActionContext.Provider value={handleActionForMessage(msg.id)}>
                      <Renderer node={msg.uiNode} />
                    </ActionContext.Provider>
                  )
                )}
              </div>
            )
          )}
        </div>

        {log.length > 0 && (
          <div className="rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
            {log.map((entry, i) => (
              <div key={i}>{entry}</div>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
  );
}