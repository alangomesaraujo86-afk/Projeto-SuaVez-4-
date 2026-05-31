import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { FirebaseCoreService } from './firebase-core.service';

@Module({
  imports: [ConfigModule],
  providers: [FirebaseCoreService],
  exports: [FirebaseCoreService],
})
export class FirebaseCoreModule {}
