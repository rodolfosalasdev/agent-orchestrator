export type AgentMode = 'auto' | 'support' | 'knowledge' | 'report';

export type RoutedBackend = 'agent-service' | 'ai-agent-rag' | 'multi-agents-crewai';

export interface RouteDecision {
  backend: RoutedBackend;
  mode: Exclude<AgentMode, 'auto'>;
  reason: string;
}
