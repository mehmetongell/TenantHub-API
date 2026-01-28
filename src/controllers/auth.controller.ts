import { Request, Response } from 'express';
import { registerTenant } from '../services/auth.service';
import { loginUser } from '../services/auth.service';

export const register = async (req: Request, res: Response) => {
  try {
    const { companyName, email, password, name } = req.body;

    if (!companyName || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const result = await registerTenant({ companyName, email, password, name });

    res.status(201).json({
      message: 'Tenant created successfully',
      data: {
        company: result.tenant.name,
        user: result.user.email,
        role: result.user.role
      }
    });

  } catch (error: any) {
    res.status(400).json({ 
      message: error.message || 'Registration failed' 
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const result = await loginUser({ email, password });

    res.status(200).json({
      message: 'Login successful',
      token: result.token, 
      user: {
        id: result.user.id,
        email: result.user.email,
        role: result.user.role
      }
    });

  } catch (error: any) {
    res.status(401).json({ 
      message: error.message || 'Login failed' 
    });
  }
};