import { PrismaClient, Role } from '@prisma/client';
import { hashPassword } from '../utils/password';
import { comparePassword } from '../utils/password';
import { generateToken } from '../utils/jwt';

const prisma = new PrismaClient();

interface RegisterInput {
  companyName: string;
  email: string;
  password: string;
  name: string;
}

export const registerTenant = async (input: RegisterInput) => {
  const { companyName, email, password, name } = input;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error('Email already in use');
  }

  const hashedPassword = await hashPassword(password);

  const result = await prisma.$transaction(async (tx) => {
    
    const newTenant = await tx.tenant.create({
      data: {
        name: companyName,
        plan: 'FREE', 
      },
    });

    const newUser = await tx.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: Role.OWNER, 
        tenantId: newTenant.id, 
      },
    });

    return { tenant: newTenant, user: newUser };
  });

  return result;
};

interface LoginInput {
  email: string;
  password: string;
}

export const loginUser = async (input: LoginInput) => {
  const { email, password } = input;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken({
    userId: user.id,
    tenantId: user.tenantId, 
    role: user.role,
  });

  return { user, token };
};