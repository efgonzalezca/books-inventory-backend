import { Router } from 'express';

export const router: Router = Router();

router.get(
  '/',
  async (_req, res): Promise<any> => {
    return res.status(200).json({
      status: 'Server running'
    })
  }
)