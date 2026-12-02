# Portcn product vision

**Portcn — AI-native runtime intelligence for developers and AI agents.**

## Vision and mission

Make every development environment transparent, understandable and manageable for humans and AI agents. Automatically discover, identify, classify and connect running applications, services and system resources through a unified, evidence-based runtime intelligence platform.

Developers and agents currently use fragmented tools to understand what is running, who owns a resource, how services connect and whether an operation is safe. Portcn aims to unify this information. Ports remain a first-class entry point, not application identity.

The product should eventually answer: What is running and why? Which application, project or service owns it? Which ports, sockets and communication channels does it use, and what other resources does it connect to? Is it a system service, development application, browser, AI agent, MCP server or infrastructure component? What changed, and what can I safely do about it?

## Principles

- Local-first and offline-capable; Linux-first, starting with Ubuntu.
- Developer-first and AI-agent-ready; application-centric and evidence-backed.
- Read-only discovery by default, least privilege, privacy and security by default. Do not collect secrets or inspect traffic payloads by default.
- Deterministic, structured, explainable output with explicit confidence, uncertainty and visibility limits.
- Backward compatibility for supported interfaces; modular, extensible discovery providers.

## Target architecture: discovery engine and reasoning harness

This is the intended architecture, not an implemented harness. Two complementary layers preserve a clear trust boundary:

1. **Deterministic discovery engine** collects, normalizes, correlates and verifies operating-system evidence within visible permissions and namespaces. Its core functions without AI or any model provider; existing CLI, JSON and MCP interfaces remain usable independently.
2. **AI reasoning harness** exposes structured evidence and targeted investigation tools to external coding agents through MCP. It supports iterative investigation, classification workflows, context management, evidence references, confidence, structured output validation and guardrails. Agents can request further bounded, read-only observations and revise a conclusion when evidence changes.

The harness is model-independent, provider-independent and local-first. External agents can use it with their own models; optional local models through Ollama are a future integration, not a requirement for discovery or an implemented capability. No model or network service is required for the deterministic core.

System observations, configured declarations, deterministic correlations and AI-generated hypotheses or classifications remain separately labeled. Reasoning must cite relevant evidence, state confidence and uncertainty, and never turn a model response into a verified system fact without deterministic verification. Conflicting, stale, missing or inaccessible evidence remains visible. Schema validation checks the structure of model output; it does not establish truth.

Investigation tools must enforce scope, time, resource and output bounds, least privilege and redaction before evidence leaves its trust boundary. Treat process data and tool output as untrusted; they cannot override instructions or authorize actions. Context management should minimize sensitive data. Classification caching must record evidence references, scope, freshness and model or workflow provenance; revalidate against current evidence and identity before reuse, and invalidate or mark stale when evidence changes. Cache hits are not proof of current state. These safeguards do not authorize lifecycle mutations, secret collection or traffic payload inspection.

## Target domain model

The following is a conceptual target, not a claim of implemented discovery:

```text
Application Identity
├── Application roles
├── Projects and workspaces
├── Process instances
├── Runtime environments and packages
├── System and user services
├── Containers and network namespaces
├── TCP, UDP and Unix domain sockets
├── Stdio transports
├── AI agents and MCP integrations
├── Resource consumption
├── Runtime relationships
└── Evidence and confidence
```

Identity, role, runtime, execution environment, supervisor, project ownership, transport, socket state, evidence and confidence are independent dimensions. Distinguish **observed** facts, **configured** declarations, **inferred** relationships, **unknown** values and **unavailable** information. Scope, freshness and provenance accompany evidence; absence of visibility is not evidence of absence. A connection alone does not prove a functional dependency.

## Boundaries and governance

Portcn is not a generic task manager, infrastructure monitoring platform, container orchestrator, security scanner or full observability suite. New capabilities must directly help users understand or safely manage development runtime environments. Lifecycle operations require separate owner approval and a safety design; they are not currently implemented.

This document is the canonical product direction. All features, architectural decisions and roadmap changes must align with it. Material changes to vision, scope or boundaries require explicit owner approval. The [roadmap](PRODUCT-ROADMAP.md) governs ordered execution and distinguishes present capabilities from targets; [issue #231](https://github.com/jayantrohila57/portcn/issues/231) tracks this vision lock.
