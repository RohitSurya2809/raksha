// Type definitions matching backend response
export interface GuardianResult {
    pest_detected: boolean;
    disease_detected: boolean;
    pest_name?: string;
    disease_name?: string;
    severity: 'Low' | 'Moderate' | 'High' | 'Critical';
    confidence_score: number;
    affected_area_percentage: number;
    organic_protectants: string[];
    chemical_protectants: string[];
    prevention_measures: string[];
    model_name: string;
    analysis_timestamp: string;
}

export interface ApiResponse {
    success: boolean;
    data: GuardianResult;
}

export interface ApiError {
    error: string;
    message: string;
}

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001').replace(/\/+$/, '');

/**
 * Analyze a crop image using the RAKSHA Guardian API
 */
export async function analyzeImage(file: File): Promise<GuardianResult> {
    const formData = new FormData();
    formData.append('image', file);

    try {
        const response = await fetch(`${API_BASE_URL}/api/guardian/protect`, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            const errorData: ApiError = await response.json();
            throw new Error(errorData.message || 'Failed to analyze image');
        }

        const data: ApiResponse = await response.json();
        return data.data;
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('Network error: Could not connect to RAKSHA Guardian API');
    }
}

/**
 * Check API health
 */
export async function checkHealth(): Promise<{ status: string; timestamp: string }> {
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        if (!response.ok) {
            throw new Error('Health check failed');
        }
        return await response.json();
    } catch (error) {
        throw new Error('Backend is offline');
    }
}
