import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('patient-request')
  async handlePatientRequest(
    @Query('symptoms') symptoms: string,
    @Query('address') address: string,
  ): Promise<{ treatment: string; hospitals: string }> {
    return this.chatService.handlePatientRequest(symptoms, address);
  }

  @Post('process-message')
  async processMessage(@Body('message') message: string): Promise<{ treatment: string; hospitals: string }> {
    return this.chatService.processMessage(message);
  }
}
