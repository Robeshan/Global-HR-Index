import { Request, Response } from 'express';

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, role } = req.body;
    // Simulate authentication / verification logic here
    res.json({
      success: true,
      user: {
        id: 'usr_demo_123',
        name: 'Demo User',
        email,
        role
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
