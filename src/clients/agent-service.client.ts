import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface AgentServiceChatResponse {
  reply: string;
  model: string;
  toolCalls: Array<{
    toolName: string;
    input: Record<string, unknown>;
    output: string;
  }>;
}

@Injectable()
export class AgentServiceClient {
  private readonly logger = new Logger(AgentServiceClient.name);
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>(
      'services.agentServiceUrl',
      'http://localhost:3000',
    );
  }

  async chat(message: string): Promise<AgentServiceChatResponse> {
    const { data } = await firstValueFrom(
      this.httpService.post<AgentServiceChatResponse>(
        `${this.baseUrl}/agent/chat`,
        { message },
      ),
    );

    this.logger.debug(`agent-service replied for message length ${message.length}`);
    return data;
  }
}
