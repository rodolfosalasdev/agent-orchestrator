export type JobStatus = 'queued' | 'running' | 'finished' | 'failed';

export interface JobRecord {
  id: string;
  topic: string;
  backend: string;
  status: JobStatus;
  result?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
}
