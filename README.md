# Agent Orchestrator

Gateway **NestJS** que unifica os três backends de agentes em uma API estável para o frontend.

Este repo é a **camada de orquestração**: roteamento de intenção, jobs assíncronos para relatórios CrewAI e contrato HTTP único para o [agent-platform](https://github.com/rodolfosalasdev/agent-platform).

## O que faz

- `POST /api/v1/messages` — recebe mensagem + modo (`auto|support|knowledge|report`)
- **Router de intenção** — decide qual backend chamar
- Proxy para:
  - [agent-service](https://github.com/rodolfosalasdev/agent-service) — suporte + tools
  - [ai-agent-llm-tools-rag](https://github.com/rodolfosalasdev/ai-agent-llm-tools-rag) — RAG
  - [multi-agents-crewai](https://github.com/rodolfosalasdev/multi-agents-crewai) — relatórios
- `GET /api/v1/jobs` — lista jobs de relatório
- `GET /api/v1/jobs/:id` — status/resultado do job
- Swagger em `/docs`

## Por que um orchestrator separado?

| Motivo | Benefício |
|---|---|
| Contrato estável | Frontend não muda quando um backend evolui |
| Roteamento central | Modo auto vs manual num só lugar |
| Jobs assíncronos | Relatórios CrewAI sem bloquear o chat |
| Deploy independente | Escala gateway e backends separadamente |

Depois você pode migrar tudo para monorepo — a arquitetura permanece igual.

## Arquitetura

```text
agent-platform (Next.js)
        │
        ▼
agent-orchestrator (:4000)
   ┌────┼────┐
   ▼    ▼    ▼
 :3000 :8001 :8002
 agent  RAG   Crew
```

## Portas locais sugeridas

| Serviço | Porta |
|---|---|
| agent-service | 3000 |
| agent-platform (frontend) | 3001 |
| agent-orchestrator | 4000 |
| ai-agent-rag API | 8001 |
| multi-agents-crewai API | 8002 |

## Como rodar

```bash
git clone https://github.com/rodolfosalasdev/agent-orchestrator.git
cd agent-orchestrator
git checkout develop

cp .env.example .env
npm install
npm run start:dev
```

### Exemplo

```bash
curl -X POST http://localhost:4000/api/v1/messages \
  -H "Content-Type: application/json" \
  -d '{"message":"Qual o status do pedido ORD-12345?","mode":"auto"}'
```

Resposta (suporte):

```json
{
  "type": "message",
  "reply": "...",
  "backend": "agent-service",
  "mode": "support",
  "reason": "Detected order/support intent"
}
```

Resposta (relatório):

```json
{
  "type": "job",
  "jobId": "uuid",
  "jobStatus": "queued",
  "backend": "multi-agents-crewai",
  "mode": "report"
}
```

## Modos de roteamento

| Modo | Backend | Uso |
|---|---|---|
| `auto` | Router decide | Produção / UX simples |
| `support` | agent-service | Pedidos, tools |
| `knowledge` | ai-agent-rag | FAQ, políticas |
| `report` | multi-agents-crewai | Relatórios longos (job) |

## Testes

```bash
npm test
npm run test:e2e
```

## Repositórios relacionados

- [agent-platform](https://github.com/rodolfosalasdev/agent-platform) — frontend
- [agent-service](https://github.com/rodolfosalasdev/agent-service)
- [ai-agent-llm-tools-rag](https://github.com/rodolfosalasdev/ai-agent-llm-tools-rag)
- [multi-agents-crewai](https://github.com/rodolfosalasdev/multi-agents-crewai)

## Licença

MIT
