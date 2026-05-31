import React, { useState } from 'react';
import { Button, Input } from './common';

interface LoginProps {
    onLoginSuccess: () => void;
}

export const Login = ({ onLoginSuccess }: LoginProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
    // Em um app real, aqui haveria uma chamada de API.
    // Para este exemplo, vamos simular um login bem-sucedido.
    alert('Login bem-sucedido! Redirecionando para o painel.');
    onLoginSuccess();
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <Input
        id="email"
        label="Email ou Documento"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        id="password"
        label="Senha"
        type="password"
        name="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div className="flex items-center justify-end">
        <div className="text-sm">
          <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
            Esqueceu sua senha?
          </a>
        </div>
      </div>
      <Button type="submit">
        Entrar
      </Button>
    </form>
  );
};

export const Register = () => {
    const [name, setName] = useState('');
    const [document, setDocument] = useState('');
    const [insurance, setInsurance] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const insuranceOptions = [
        { value: '', label: '-- Selecione uma opção --', disabled: true },
        { value: 'amil', label: 'Amil' },
        { value: 'bradesco', label: 'Bradesco Saúde' },
        { value: 'sulamerica', label: 'SulAmérica' },
        { value: 'unimed', label: 'Unimed' },
        { value: 'outro', label: 'Outro' },
        { value: 'nenhum', label: 'Nenhum' },
    ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }
    console.log('Registration attempt:', { name, document, email, password, insurance });
    alert('Cadastro submetido! Verifique o console para mais detalhes.');
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
            id="name"
            label="Nome Completo"
            type="text"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
        <Input
            id="document"
            label="Documento (CPF)"
            type="text"
            name="document"
            required
            value={document}
            onChange={(e) => setDocument(e.target.value)}
        />
        <div>
            <label htmlFor="insurance" className="block text-sm font-medium text-gray-700">
                Convênio Médico
            </label>
            <div className="mt-1">
                <select
                    id="insurance"
                    name="insurance"
                    value={insurance}
                    onChange={(e) => setInsurance(e.target.value)}
                    required
                    className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                    {insuranceOptions.map(option => (
                        <option key={option.value} value={option.value} disabled={option.disabled}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
        <Input
            id="email-register"
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />
        <Input
            id="password-register"
            label="Senha"
            type="password"
            name="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
        <Input
            id="confirm-password"
            label="Confirmar Senha"
            type="password"
            name="confirm-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <div className="pt-2">
            <Button type="submit">
                Cadastrar
            </Button>
        </div>
    </form>
  );
};