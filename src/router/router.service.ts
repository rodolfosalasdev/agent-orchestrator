import { Injectable } from '@nestjs/common';
import { AgentMode, RouteDecision, RoutedBackend } from './router.types';

@Injectable()
export class RouterService {
  resolve(message: string, mode: AgentMode): RouteDecision {
    if (mode !== 'auto') {
      return {
        backend: this.backendForMode(mode),
        mode,
        reason: `Explicit mode selected: ${mode}`,
      };
    }

    const normalized = message.toLowerCase();

    if (this.looksLikeReport(normalized)) {
      return {
        backend: 'multi-agents-crewai',
        mode: 'report',
        reason: 'Detected report/research intent',
      };
    }

    if (this.looksLikeOrder(normalized)) {
      return {
        backend: 'agent-service',
        mode: 'support',
        reason: 'Detected order/support intent',
      };
    }

    if (this.looksLikeKnowledge(normalized)) {
      return {
        backend: 'ai-agent-rag',
        mode: 'knowledge',
        reason: 'Detected FAQ/policy intent',
      };
    }

    return {
      backend: 'ai-agent-rag',
      mode: 'knowledge',
      reason: 'Defaulting to knowledge base for general questions',
    };
  }

  private backendForMode(mode: Exclude<AgentMode, 'auto'>): RoutedBackend {
    const map: Record<Exclude<AgentMode, 'auto'>, RoutedBackend> = {
      support: 'agent-service',
      knowledge: 'ai-agent-rag',
      report: 'multi-agents-crewai',
    };
    return map[mode];
  }

  private looksLikeOrder(message: string): boolean {
    return (
      /\bord-\d+\b/i.test(message) ||
      /pedido|order|status|entrega|rastre/i.test(message)
    );
  }

  private looksLikeKnowledge(message: string): boolean {
    return /política|policy|devolu|reembol|faq|plano|suporte|horário|integra/i.test(
      message,
    );
  }

  private looksLikeReport(message: string): boolean {
    return /relatório|relatorio|brief|executiv|pesquis|research|análise|analise|tendência|tendencia|resumo completo/i.test(
      message,
    );
  }
}
