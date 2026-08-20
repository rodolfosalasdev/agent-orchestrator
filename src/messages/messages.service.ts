import { Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { AgentServiceClient } from '../clients/agent-service.client';
import { CrewServiceClient } from '../clients/crew-service.client';
import { RagServiceClient } from '../clients/rag-service.client';
import { JobsService } from '../jobs/jobs.service';
import { RouterService } from '../router/router.service';
import { AgentMode } from '../router/router.types';
import { CreateMessageDto } from './dto/create-message.dto';
import { MessageResponseDto } from './dto/message-response.dto';

@Injectable()
export class MessagesService {
  private readonly logger = new Logger(MessagesService.name);

  constructor(
    private readonly routerService: RouterService,
    private readonly agentServiceClient: AgentServiceClient,
    private readonly ragServiceClient: RagServiceClient,
    private readonly crewServiceClient: CrewServiceClient,
    private readonly jobsService: JobsService,
  ) {}

  async create(dto: CreateMessageDto): Promise<MessageResponseDto> {
    const mode: AgentMode = dto.mode ?? 'auto';
    const decision = this.routerService.resolve(dto.message, mode);
    const conversationId = dto.conversationId ?? randomUUID();

    if (decision.mode === 'report') {
      const job = await this.jobsService.enqueueReport(
        dto.message,
        decision.backend,
        this.crewServiceClient,
      );

      return {
        type: 'job',
        jobId: job.id,
        jobStatus: job.status,
        backend: decision.backend,
        mode: decision.mode,
        reason: decision.reason,
        conversationId,
      };
    }

    if (decision.backend === 'agent-service') {
      const response = await this.agentServiceClient.chat(dto.message);
      return {
        type: 'message',
        reply: response.reply,
        backend: decision.backend,
        mode: decision.mode,
        reason: decision.reason,
        conversationId,
        toolCalls: response.toolCalls,
      };
    }

    const ragResponse = await this.ragServiceClient.ask(dto.message);
    return {
      type: 'message',
      reply: ragResponse.answer,
      backend: decision.backend,
      mode: decision.mode,
      reason: decision.reason,
      conversationId,
      sources: ['knowledge-base'],
    };
  }
}
