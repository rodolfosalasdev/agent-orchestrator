import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface RagAskResponse {
  answer: string;
  model?: string;
}

@Injectable()
export class RagServiceClient {
  private readonly logger = new Logger(RagServiceClient.name);
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>(
      'services.ragServiceUrl',
      'http://localhost:8001',
    );
  }

  async ask(question: string): Promise<RagAskResponse> {
    const { data } = await firstValueFrom(
      this.httpService.post<RagAskResponse>(`${this.baseUrl}/ask`, {
        question,
      }),
    );

    this.logger.debug(`rag-service replied for question length ${question.length}`);
    return data;
  }
}
