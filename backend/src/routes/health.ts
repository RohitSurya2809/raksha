import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
        status: 'ok',
        service: 'RAKSHA Guardian API',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

export default router;
