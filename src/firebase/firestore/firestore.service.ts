import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { FirebaseCoreService } from '../firebase-core.service';

@Injectable()
export class FirestoreService implements OnModuleInit {
  private readonly logger = new Logger(FirestoreService.name);
  private firestore: admin.firestore.Firestore;

  constructor(private readonly firebaseCore: FirebaseCoreService) {}

  onModuleInit() {
    this.firestore = admin.firestore(this.firebaseCore.getApp());
    this.logger.log('✅ Firestore inicializado com sucesso');
  }

  /**
   * Retorna a instância do Firestore para uso direto
   * Use quando precisar de queries complexas ou métodos específicos
   * @example
   * const db = this.firestoreService.getFirestore();
   * await db.collection('clients').doc('id123').get();
   */
  getFirestore(): admin.firestore.Firestore {
    return this.firestore;
  }

  /**
   * Atalho para acessar uma coleção
   * Facilita o código e evita repetição
   * @example
   * const clientsRef = this.firestoreService.collection('clients');
   * await clientsRef.add({ name: 'João' });
   */
  collection(collectionName: string): admin.firestore.CollectionReference {
    return this.firestore.collection(collectionName);
  }
}
