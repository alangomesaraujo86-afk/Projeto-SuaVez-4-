import { Injectable } from '@nestjs/common';
import GroqClient from 'groq-sdk';

@Injectable()
export class ChatService {
  private readonly client: GroqClient;

  constructor() {
    this.client = new GroqClient({ apiKey: process.env.GROQ_API_KEY });
  }

  async handlePatientRequest(symptoms: string, address: string): Promise<{ treatment: string; hospitals: string }> {
    const treatmentPrompt = `Descreva um tratamento para os seguintes sintomas: ${symptoms}`;
    const hospitalsPrompt = `Liste hospitais próximos ao seguinte endereço: ${address}`;

    const [treatmentResponse, hospitalsResponse] = await Promise.all([
      this.client.chat.completions.create({
        messages: [{ role: 'user', content: treatmentPrompt }],
        model: 'openai/gpt-oss-20b',
      }),
      this.client.chat.completions.create({
        messages: [{ role: 'user', content: hospitalsPrompt }],
        model: 'openai/gpt-oss-20b',
      }),
    ]);

    return {
      treatment: treatmentResponse.choices[0].message.content || 'Nenhuma resposta gerada para o tratamento.',
      hospitals: hospitalsResponse.choices[0].message.content || 'Nenhuma resposta gerada para hospitais.',
    };
  }

  async processMessage(message: string): Promise<{ treatment: string; hospitals: string }> {
    const treatmentPrompt = `Descreva um tratamento para os sintomas mencionados: ${message}`;
    const hospitalsPrompt = `Liste hospitais próximos ao endereço mencionado: ${message}`;

    const [treatmentResponse, hospitalsResponse] = await Promise.all([
      this.client.chat.completions.create({
        messages: [{ role: 'user', content: treatmentPrompt }],
        model: 'openai/gpt-oss-20b',
      }),
      this.client.chat.completions.create({
        messages: [{ role: 'user', content: hospitalsPrompt }],
        model: 'openai/gpt-oss-20b',
      }),
    ]);

    if (/o que você faz|quais são suas funcionalidades|como você pode me ajudar/i.test(message)) {
      return {
        treatment: '<p><strong>Eu auxilio na descrição de tratamentos:</strong> com base nos sintomas fornecidos.</p>',
        hospitals: '<p><strong>Eu também ajudo:</strong> a encontrar hospitais próximos com base no endereço informado.</p>',
      };
    }

    if (/hospital|hospitais|próximo/i.test(message)) {
      const hospitalsPrompt = `Liste os 5 hospitais mais próximos ao endereço mencionado: ${message}`;
      const hospitalsResponse = await this.client.chat.completions.create({
        messages: [{ role: 'user', content: hospitalsPrompt }],
        model: 'openai/gpt-oss-20b',
      });

      return {
        treatment: '',
        hospitals: hospitalsResponse.choices[0].message.content || 'Nenhuma resposta gerada para hospitais.',
      };
    }

    return {
      treatment: treatmentResponse.choices[0].message.content || 'Nenhuma resposta gerada para o tratamento.',
      hospitals: hospitalsResponse.choices[0].message.content || 'Nenhuma resposta gerada para hospitais.',
    };
  }
}
