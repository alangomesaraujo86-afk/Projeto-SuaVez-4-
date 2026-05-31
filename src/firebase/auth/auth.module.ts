import { Module } from '@nestjs/common';
import { FirebaseCoreModule } from '../firebase-core.module';
import { FirebaseAuthService } from './auth.service';

@Module({
  imports: [FirebaseCoreModule],
  providers: [FirebaseAuthService],
  exports: [FirebaseAuthService],
})
export class FirebaseAuthModule {}