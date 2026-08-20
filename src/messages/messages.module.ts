import { Module } from '@nestjs/common';
import { ClientsModule } from '../clients/clients.module';
import { JobsModule } from '../jobs/jobs.module';
import { RouterService } from '../router/router.service';
import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';

@Module({
  imports: [ClientsModule, JobsModule],
  controllers: [MessagesController],
  providers: [MessagesService, RouterService],
})
export class MessagesModule {}
