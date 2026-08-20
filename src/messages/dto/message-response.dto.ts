import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class MessageResponseDto {
  @ApiProperty({ enum: ['message', 'job'] })
  type!: 'message' | 'job';

  @ApiPropertyOptional()
  reply?: string;

  @ApiPropertyOptional()
  jobId?: string;

  @ApiPropertyOptional({ enum: ['queued', 'running', 'finished', 'failed'] })
  jobStatus?: 'queued' | 'running' | 'finished' | 'failed';

  @ApiProperty()
  backend!: string;

  @ApiProperty()
  mode!: string;

  @ApiProperty()
  reason!: string;

  @ApiPropertyOptional()
  conversationId?: string;

  @ApiPropertyOptional({ type: [Object] })
  toolCalls?: Array<Record<string, unknown>>;

  @ApiPropertyOptional({ type: [String] })
  sources?: string[];
}
