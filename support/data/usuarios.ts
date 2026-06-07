import * as dotenv from 'dotenv';
dotenv.config();

export const usuarios = {
  admin: {
    email: process.env.ADMIN_EMAIL ?? 'admin@biblioteca.com',
    password: process.env.ADMIN_PASSWORD ?? 'admin123',
    nome: 'Administrador',
  },
  padrao: {
    email: process.env.USER_EMAIL ?? 'usuario@teste.com',
    password: process.env.USER_PASSWORD ?? 'user123',
    nome: 'Usuário',
  },
  invalido: {
    email: 'naoexiste@email.com',
    password: 'senhaerrada',
  },
  novoRegistro: {
    nome: 'João Silva Teste',
    email: `joao.silva.${Date.now()}@email.com`,
    phone: '(11) 98765-4321',
    password: 'Senha@123',
    confirmPassword: 'Senha@123',
  },
};
