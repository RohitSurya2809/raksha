import { Router, Request, Response } from 'express';
import { upload } from '../middleware/upload';
import { analyzeImage } from '../services/aiGuardianService';

const router = Router();

/**
 * POST /api/guardian/protect
 * Analyzes uploaded crop image and returns disease/pest diagnosis
 */
router.post('/protect', upload.single('image'), async (req: Request, res: Response) => {
    try {
        // Check if file was uploaded
        if (!req.file) {
            return res.status(400).json({
                error: 'Bad Request',
                message: 'No image file provided. Please upload an image.'
            });
        }

        console.log(`📸 Analyzing image: ${req.file.originalname} (${req.file.size} bytes)`);

        // Analyze the image using AI Guardian service
        const result = await analyzeImage(req.file.buffer);

        console.log(`✅ Analysis complete: ${result.disease_name || result.pest_name} detected`);

        // Return the analysis result
        res.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('❌ Error analyzing image:', error);

        // Handle specific multer errors
        if (error instanceof Error) {
            if (error.message.includes('Only image files')) {
                return res.status(400).json({
                    error: 'Invalid File Type',
                    message: 'Please upload an image file (JPG, PNG, etc.)'
                });
            }

            if (error.message.includes('File too large') || (error as { code?: string }).code === 'LIMIT_FILE_SIZE') {
                return res.status(400).json({
                    error: 'File Too Large',
                    message: 'Image size must be less than 10MB'
                });
            }
        }

        res.status(500).json({
            error: 'Analysis Failed',
            message: 'RAKSHA could not analyze this image. Please try another photo.'
        });
    }
});

export default router;
