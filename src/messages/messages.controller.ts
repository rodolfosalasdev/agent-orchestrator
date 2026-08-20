import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateMessageDto } from './dto/create-message.dto';
import { MessageResponseDto } from './dto/message-response.dto';
import { MessagesService } from './messages.service';

@ApiTags('messages')
@Controller('api/v1/messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @ApiOperation({
    summary: 'Send a message to the agent platform router',
  })
  @ApiResponse({ status: 201, type: MessageResponseDto })
  create(@Body() dto: CreateMessageDto): Promise<MessageResponseDto> {
    return this.messagesService.create(dto);
  }
}
