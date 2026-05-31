import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { FirestoreModule } from 'src/firebase/firestore/firestore.module';
import { FirebaseAuthModule } from 'src/firebase/auth/auth.module';

@Module({
  imports: [FirestoreModule, FirebaseAuthModule],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
