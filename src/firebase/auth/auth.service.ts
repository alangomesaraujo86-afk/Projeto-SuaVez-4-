import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { FirebaseCoreService } from '../firebase-core.service';

@Injectable()
export class FirebaseAuthService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseAuthService.name);
  private auth: admin.auth.Auth;

  constructor(private readonly firebaseCore: FirebaseCoreService) {}

  onModuleInit() {
    this.auth = admin.auth(this.firebaseCore.getApp());
    this.logger.log('✅ Firebase Auth inicializado com sucesso');
  }

  /**
   * Retorna a instância do Auth para uso direto
   * Use quando precisar de métodos específicos do Firebase Auth
   * @example
   * const auth = this.firebaseAuthService.getAuth();
   * await auth.createUser({ email, password });
   */
  getAuth(): admin.auth.Auth {
    return this.auth;
  }
}