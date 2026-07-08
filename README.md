# A2UI Renderer

A minimal Agent-to-User Interface (A2UI) renderer built with React and TypeScript. In this app, a simulated agent returns a structured JSON payload that describes a UI, and the renderer converts that payload into interactive React components without executing arbitrary code.

This project was built as a small, understandable demo of a safer AI-to-UI pattern where the model only describes the UI, while the client renders it using trusted components.

---

## What this project does

Instead of asking an AI to return raw HTML or JavaScript, it returns a declarative JSON tree such as:

```json
{
  "type": "card",
  "title": "Confirm",
  "children": [
    {
      "type": "button",
      "label": "Yes",
      "action": "confirm"
    }
  ]
}
```

The renderer reads this structure, validates it, and maps each node to a trusted React component.

---

## High-level architecture

```mermaid
flowchart LR
    U[User] --> A[App.tsx]
    A --> G[Mock Agent<br/>src/mock/agent.ts]
    G --> P[JSON A2UI Payload]
    P --> V[Zod Validation]
    V -->|Valid| R[Renderer.tsx]
    V -->|Invalid| E[Error Card]
    R --> F[ComponentFactory.tsx]
    F --> UI[UI Components]
    UI --> ACT[Action Context]
    ACT --> A
```

### Working flow

```mermaid
sequenceDiagram
    actor User
    participant App as App.tsx
    participant Agent as Mock Agent
    participant Validator as Zod Schema
    participant Renderer as Renderer.tsx
    participant Factory as ComponentFactory.tsx

    User->>App: Types a prompt
    App->>Agent: getAgentResponse(prompt)
    Agent-->>App: A2UI JSON payload
    App->>Validator: validateA2UIPayload(payload)
    Validator-->>App: valid / invalid

    alt Payload is valid
        App->>Renderer: Render the UI tree
        Renderer->>Factory: Resolve component type
        Factory-->>Renderer: Trusted React component
        Renderer-->>User: Interactive UI appears
    else Payload is invalid
        App-->>User: Friendly validation error card
    end
```

---

## Project structure

```text
src/
├── App.tsx
├── context/
│   └── ActionContext.tsx
├── mock/
│   ├── agent.ts
│   ├── payload1.ts
│   └── payload2.ts
├── renderer/
│   ├── ComponentFactory.tsx
│   └── Renderer.tsx
├── types/
│   ├── a2ui.ts
│   └── a2ui.schema.ts
└── ui/
    ├── Button.tsx
    ├── Card.tsx
    ├── Container.tsx
    ├── Form.tsx
    ├── Text.tsx
    └── TextField.tsx
```

### What each part is responsible for

- App.tsx: chat-style shell, input handling, validation, and rendering of the agent response
- mock/agent.ts: simulates the agent and maps prompts to predefined A2UI payloads
- renderer/: recursive renderer and component registry
- ui/: trusted UI components that the renderer can display
- types/: TypeScript models and Zod validation schema
- context/: shared action callback for buttons and forms

---

## How the rendering pipeline works

1. The user enters a prompt.
2. A mock agent returns a JSON payload describing the UI.
3. The payload is validated with Zod before rendering.
4. The renderer walks the tree recursively.
5. Each node is resolved through the component factory.
6. The matching UI component is displayed.
7. Button clicks and form submission trigger a shared action callback.

This keeps the UI layer predictable, safe, and easy to extend.

---

## Supported component types

The current implementation supports these A2UI nodes:

- container
- card
- text
- button
- text-field
- form

Each one is rendered by a trusted component in the UI layer.

---

## Live demo

Open the deployed app here:

https://a2-ui-renderer.vercel.app/

## Getting started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Then open the local Vite URL, usually http://localhost:5173.

### Try these example prompts

- "I'm interested, contact me" → renders a lead capture form
- "confirm my slot" → renders a confirmation card with buttons
- "send me something broken" → shows a validation error instead of crashing

---

## Design choices

### Registry-based rendering

The renderer does not hardcode each component in many conditionals. Instead, it uses a central registry in the component factory. This makes the system easier to extend.

### Type safety with TypeScript

The component tree is strongly typed with a discriminated union, so each component receives the right props.

### Runtime safety with Zod

Even though TypeScript helps at compile time, the app also validates incoming payloads at runtime. This prevents malformed or unexpected UI specs from breaking the UI.

### Action handling

Buttons and forms use a shared action context so interactions can be handled from a single place.

---

## Development commands

```bash
npm run dev     # start local dev server
npm run build   # build for production
npm run lint    # run ESLint
npm run preview # preview the production build
```

---

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Zod

---

## Future ideas

- Replace the mock agent with a real LLM or backend service
- Add more component types such as select, checkbox, or list
- Add tests for rendering and validation
- Support richer interaction models and multi-step flows