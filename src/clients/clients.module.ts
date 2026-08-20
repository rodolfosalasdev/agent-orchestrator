import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AgentServiceClient } from './agent-service.client';
import { CrewServiceClient } from './crew-service.client';
import { RagServiceClient } from './rag-service.client';

@Module({
  imports: [
    HttpModule.register({
      timeout: 120000,
      maxRedirects: 3,
    }),
  ],
  providers: [AgentServiceClient, RagServiceClient, CrewServiceClient],
  exports: [AgentServiceClient, RagServiceClient, CrewServiceClient],
})
export class ClientsModule {}
