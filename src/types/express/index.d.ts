import { Role } from '@prisma/client';

export {}; 

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      id: string;
      tenantId: string;
      role: Role;
    };
  }
}