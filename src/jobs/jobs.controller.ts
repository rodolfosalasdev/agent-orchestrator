import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { JobsService } from './jobs.service';

@ApiTags('jobs')
@Controller('api/v1/jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get()
  @ApiOperation({ summary: 'List report jobs' })
  list() {
    return this.jobsService.list();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get report job by id' })
  get(@Param('id') id: string) {
    return this.jobsService.get(id);
  }
}
