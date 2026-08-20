import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { AgentMode } from '../../router/router.types';

export class CreateMessageDto {
  @ApiProperty({
    example: 'Qual o status do pedido ORD-12345?',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(8000)
  message!: string;

  @ApiPropertyOptional({
    enum: ['auto', 'support', 'knowledge', 'report'],
    default: 'auto',
  })
  @IsOptional()
  @IsEnum(['auto', 'support', 'knowledge', 'report'])
  mode?: AgentMode;

  @ApiPropertyOptional({
    description: 'Optional conversation id for future persistence',
  })
  @IsOptional()
  @IsString()
  conversationId?: string;
}
