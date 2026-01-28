import { Request, Response } from 'express';
import { createCheckoutSession } from '../services/subscription.service';

export const createSession = async (req: Request, res: Response) => {
  try {
    const tenantId = req.user!.tenantId;
    const userId = req.user!.id;

    const checkoutUrl = await createCheckoutSession(tenantId, userId);

    res.status(200).json({ url: checkoutUrl });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};