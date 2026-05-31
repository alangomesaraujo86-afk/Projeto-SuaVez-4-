import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseCoreService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseCoreService.name);
  private firebaseApp: admin.app.App;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    try {
      // Obtendo variáveis de ambiente
      const projectId = this.configService.get<string>('FIREBASE_PROJECT_ID');
      const clientEmail = this.configService.get<string>(
        'FIREBASE_CLIENT_EMAIL',
      );
      const privateKey = this.configService.get<string>('FIREBASE_PRIVATE_KEY');

      if (!projectId || !clientEmail || !privateKey) {
        throw new Error(
          'Variáveis de ambiente do Firebase não estão definidas corretamente.',
        );
      }
      // Corrijo o privateKey
      const formattedPrivateKey = privateKey?.replace(/\\n/g, '\n');

      // Inicializando o app do Firebase
      this.firebaseApp = admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey: formattedPrivateKey,
        }),
      });

      this.logger.log('Firebase app iniciado com sucesso');
    } catch (error) {
      this.logger.error('Firebase app não inicializado', error);
      throw error;
    }
  }

  getApp(): admin.app.App {
    if (!this.firebaseApp) {
      throw new Error('Firebase app não inicializado');
    }
    return this.firebaseApp;
  }
}
