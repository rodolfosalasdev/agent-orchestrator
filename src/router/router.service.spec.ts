import { RouterService } from './router.service';

describe('RouterService', () => {
  let service: RouterService;

  beforeEach(() => {
    service = new RouterService();
  });

  it('routes order questions to agent-service in auto mode', () => {
    const decision = service.resolve('Qual o status do pedido ORD-12345?', 'auto');
    expect(decision.backend).toBe('agent-service');
    expect(decision.mode).toBe('support');
  });

  it('routes policy questions to rag service in auto mode', () => {
    const decision = service.resolve('Qual a política de devolução?', 'auto');
    expect(decision.backend).toBe('ai-agent-rag');
    expect(decision.mode).toBe('knowledge');
  });

  it('routes report requests to crew service in auto mode', () => {
    const decision = service.resolve(
      'Gere um relatório executivo sobre IA em suporte',
      'auto',
    );
    expect(decision.backend).toBe('multi-agents-crewai');
    expect(decision.mode).toBe('report');
  });

  it('respects explicit mode selection', () => {
    const decision = service.resolve('anything', 'support');
    expect(decision.backend).toBe('agent-service');
    expect(decision.mode).toBe('support');
  });
});
