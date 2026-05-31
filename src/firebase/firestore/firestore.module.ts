import { Module } from '@nestjs/common';
import { FirebaseCoreModule } from '../firebase-core.module';
import { FirestoreService } from './firestore.service';

@Module({
  imports: [FirebaseCoreModule],
  providers: [FirestoreService],
  exports: [FirestoreService],
})
export class FirestoreModule {}
