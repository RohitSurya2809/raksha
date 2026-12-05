import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRouter from './routes/health';
import guardianRouter from './routes/guardian';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'];

// Middleware
app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps, curl, Postman)
        if (!origin) return callback(null, true);

        if (ALLOWED_ORIGINS.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/health', healthRouter);
app.use('/api/guardian', guardianRouter);

// Root endpoint
app.get('/', (req: Request, res: Response) => {
    res.json({
        name: 'RAKSHA API',
        version: '1.0.0',
        description: 'Real-time AI Crop Health Shield',
        endpoints: {
            health: '/health',
            protect: '/api/guardian/protect'
        }
    });
});

// 404 handler
app.use((req: Request, res: Response) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.method} ${req.path} not found`
    });
});

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error('Error:', err.message);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log('🛡️  RAKSHA Guardian API is online!');
    console.log(`📡 Server running on http://localhost:${PORT}`);
    console.log(`🌍 CORS enabled for: ${ALLOWED_ORIGINS.join(', ')}`);
    console.log(`⚡ Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;
