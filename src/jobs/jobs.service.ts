import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CrewServiceClient } from '../clients/crew-service.client';
import { JobRecord, JobStatus } from './job.types';

@Injectable()
export class JobsService {
  private readonly logger = new Logger(JobsService.name);
  private readonly jobs = new Map<string, JobRecord>();

  async enqueueReport(
    topic: string,
    backend: string,
    crewClient: CrewServiceClient,
  ): Promise<JobRecord> {
    const now = new Date().toISOString();
    const job: JobRecord = {
      id: randomUUID(),
      topic,
      backend,
      status: 'queued',
      createdAt: now,
      updatedAt: now,
    };

    this.jobs.set(job.id, job);
    void this.runReportJob(job.id, topic, crewClient);
    return job;
  }

  list(): JobRecord[] {
    return [...this.jobs.values()].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  get(id: string): JobRecord {
    const job = this.jobs.get(id);
    if (!job) {
      throw new NotFoundException(`Job ${id} not found`);
    }
    return job;
  }

  private async runReportJob(
    jobId: string,
    topic: string,
    crewClient: CrewServiceClient,
  ): Promise<void> {
    this.updateStatus(jobId, 'running');

    try {
      const response = await crewClient.research(topic);
      const job = this.jobs.get(jobId);
      if (!job) {
        return;
      }

      job.status = 'finished';
      job.result = response.result;
      job.updatedAt = new Date().toISOString();
      this.jobs.set(jobId, job);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown crew service error';
      this.logger.error(`Job ${jobId} failed: ${message}`);

      const job = this.jobs.get(jobId);
      if (!job) {
        return;
      }

      job.status = 'failed';
      job.error = message;
      job.updatedAt = new Date().toISOString();
      this.jobs.set(jobId, job);
    }
  }

  private updateStatus(jobId: string, status: JobStatus): void {
    const job = this.jobs.get(jobId);
    if (!job) {
      return;
    }

    job.status = status;
    job.updatedAt = new Date().toISOString();
    this.jobs.set(jobId, job);
  }
}
