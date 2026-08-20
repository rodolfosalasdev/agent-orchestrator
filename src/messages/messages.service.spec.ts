import { Test, TestingModule } from '@nestjs/testing';
import { AgentServiceClient } from '../clients/agent-service.client';
import { CrewServiceClient } from '../clients/crew-service.client';
import { RagServiceClient } from '../clients/rag-service.client';
import { JobsService } from '../jobs/jobs.service';
import { RouterService } from '../router/router.service';
import { MessagesService } from './messages.service';

describe('MessagesService', () => {
  let service: MessagesService;
  let jobsService: JobsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MessagesService,
        RouterService,
        {
          provide: AgentServiceClient,
          useValue: {
            chat: jest.fn().mockResolvedValue({
              reply: 'Pedido enviado',
              model: 'gpt-4o-mini',
              toolCalls: [],
            }),
          },
        },
        {
          provide: RagServiceClient,
          useValue: {
            ask: jest.fn().mockResolvedValue({ answer: 'Prazo de 30 dias' }),
          },
        },
        {
          provide: CrewServiceClient,
          useValue: {
            research: jest.fn().mockResolvedValue({
              result: '# Brief\n\nConteúdo',
              topic: 'AI',
            }),
          },
        },
        JobsService,
      ],
    }).compile();

    service = module.get(MessagesService);
    jobsService = module.get(JobsService);
  });

  it('returns immediate message for support routing', async () => {
    const response = await service.create({
      message: 'Status do pedido ORD-12345',
      mode: 'support',
    });

    expect(response.type).toBe('message');
    expect(response.backend).toBe('agent-service');
    expect(response.reply).toContain('Pedido');
  });

  it('returns job handle for report routing', async () => {
    jest.spyOn(jobsService, 'enqueueReport').mockResolvedValue({
      id: 'job-1',
      topic: 'Relatório de IA',
      backend: 'multi-agents-crewai',
      status: 'queued',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    const response = await service.create({
      message: 'Gere um relatório executivo sobre IA',
      mode: 'report',
    });

    expect(response.type).toBe('job');
    expect(response.jobId).toBe('job-1');
  });
});
