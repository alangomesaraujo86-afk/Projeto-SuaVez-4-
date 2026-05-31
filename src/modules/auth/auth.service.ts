import { Injectable } from '@nestjs/common';
import { FirebaseAuthService } from 'src/firebase/auth/auth.service';
import { FirestoreService } from 'src/firebase/firestore/firestore.service';
import { SignUpDto } from './dto/sign-up.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly firestoreDb: FirestoreService,
    private readonly firebaseAuth: FirebaseAuthService,
  ) {}

  async signUp(data: SignUpDto) {
    const auth = this.firebaseAuth.getAuth();
    const userRecord = await auth.createUser({
      email: data.email,
      password: data.password,
      displayName: data.name,
    });

    const newUser = await this.firestoreDb
      .collection('users')
      .doc(userRecord.uid)
      .set({
        name: data.name,
        email: data.email,
        cpf: data.cpf,
        medical_insurance: data.medical_insurance,
        role: 'user',
      });

    return {
      message: 'Usuário criado com sucesso',
      newUser,
    };
  }
}
