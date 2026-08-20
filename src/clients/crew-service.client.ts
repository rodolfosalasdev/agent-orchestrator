import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface CrewResearchResponse {
  result: string;
  topic: string;
}

@Injectable()
export class CrewServiceClient {
  private readonly logger = new Logger(CrewServiceClient.name);
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>(
      'services.crewServiceUrl',
      'http://localhost:8002',
    );
  }

  async research(topic: string): Promise<CrewResearchResponse> {
    const { data } = await firstValueFrom(
      this.httpService.post<CrewResearchResponse>(`${this.baseUrl}/research`, {
        topic,
      }),
    );

    this.logger.debug(`crew-service completed research for topic length ${topic.length}`);
    return data;
  }
}
