// Type definitions for AI Guardian Service

export interface GuardianResult {
    pest_detected: boolean;
    disease_detected: boolean;
    pest_name?: string;
    disease_name?: string;
    severity: 'Low' | 'Moderate' | 'High' | 'Critical';
    confidence_score: number; // 0-100
    affected_area_percentage: number; // 0-100
    organic_protectants: string[];
    chemical_protectants: string[];
    prevention_measures: string[];
    model_name: string;
    analysis_timestamp: string;
}

// Mock disease database
const MOCK_DISEASES = [
    {
        name: 'Early Blight',
        severity: 'High',
        pest_name: 'Alternaria solani',
        organic: ['Neem oil spray (2-3 times per week)', 'Remove and destroy infected leaves', 'Apply copper-based fungicide'],
        chemical: ['Mancozeb', 'Chlorothalonil', 'Azoxystrobin'],
        prevention: ['Improve air circulation', 'Avoid overhead watering', 'Rotate crops annually', 'Use disease-resistant varieties']
    },
    {
        name: 'Late Blight',
        severity: 'Critical',
        pest_name: 'Phytophthora infestans',
        organic: ['Copper fungicide spray', 'Remove infected plants immediately', 'Improve drainage'],
        chemical: ['Metalaxyl', 'Dimethomorph', 'Mandipropamid'],
        prevention: ['Plant in well-drained soil', 'Avoid wetting foliage', 'Space plants properly', 'Monitor weather conditions']
    },
    {
        name: 'Powdery Mildew',
        severity: 'Moderate',
        pest_name: 'Erysiphe cichoracearum',
        organic: ['Baking soda spray (1 tbsp/gallon)', 'Milk spray (1:9 ratio)', 'Sulfur dust'],
        chemical: ['Myclobutanil', 'Propiconazole', 'Trifloxystrobin'],
        prevention: ['Ensure good air circulation', 'Avoid overhead irrigation', 'Prune overcrowded areas', 'Plant in sunny locations']
    },
    {
        name: 'Bacterial Leaf Spot',
        severity: 'Moderate',
        pest_name: 'Xanthomonas campestris',
        organic: ['Copper spray', 'Remove infected leaves', 'Avoid working with wet plants'],
        chemical: ['Copper hydroxide', 'Streptomycin (where legal)', 'Fixed copper'],
        prevention: ['Use disease-free seeds', 'Avoid overhead watering', 'Sanitize tools', 'Rotate crops']
    },
    {
        name: 'Septoria Leaf Spot',
        severity: 'Moderate',
        pest_name: 'Septoria lycopersici',
        organic: ['Neem oil', 'Remove lower leaves', 'Mulch around plants'],
        chemical: ['Chlorothalonil', 'Mancozeb', 'Copper fungicides'],
        prevention: ['Stake and prune plants', 'Water at soil level', 'Remove plant debris', 'Use mulch']
    },
    {
        name: 'Aphid Infestation',
        severity: 'Low',
        pest_name: 'Aphidoidea',
        organic: ['Insecticidal soap spray', 'Neem oil', 'Release ladybugs', 'Strong water spray'],
        chemical: ['Imidacloprid', 'Acetamiprid', 'Thiamethoxam'],
        prevention: ['Encourage beneficial insects', 'Use reflective mulch', 'Remove weeds', 'Monitor regularly']
    }
];

/**
 * Mock AI analysis service
 * Returns realistic crop disease diagnosis based on simple image characteristics
 * In production, this would call a real AI model (TensorFlow, PyTorch, or cloud API)
 */
export async function analyzeImage(imageBuffer: Buffer): Promise<GuardianResult> {
    if (!imageBuffer || imageBuffer.length === 0) {
        throw new Error('Image buffer is empty');
    }
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simple mock logic: use file size and random selection to pick a disease
    const fileSize = imageBuffer.length;
    const index = fileSize % MOCK_DISEASES.length;
    const disease = MOCK_DISEASES[index];

    // Generate confidence score (85-98% for realism)
    const confidence_score = 85 + Math.floor(Math.random() * 13);

    // Generate affected area (20-70%)
    const affected_area_percentage = 20 + Math.floor(Math.random() * 50);

    // Determine if it's a pest or disease based on the name
    const isPest = disease.name.toLowerCase().includes('aphid') ||
        disease.name.toLowerCase().includes('mite') ||
        disease.name.toLowerCase().includes('worm');

    return {
        pest_detected: isPest,
        disease_detected: !isPest,
        pest_name: isPest ? disease.pest_name : undefined,
        disease_name: !isPest ? disease.name : undefined,
        severity: disease.severity as 'Low' | 'Moderate' | 'High' | 'Critical',
        confidence_score,
        affected_area_percentage,
        organic_protectants: disease.organic,
        chemical_protectants: disease.chemical,
        prevention_measures: disease.prevention,
        model_name: 'RAKSHA-Guardian-Mock-v1.0',
        analysis_timestamp: new Date().toISOString()
    };
}

/**
 * Placeholder for real AI integration
 * This function signature would remain the same, just swap the implementation
 */
export async function analyzeImageWithRealAI(imageBuffer: Buffer): Promise<GuardianResult> {
    // TODO: Integrate with actual AI service
    // Example services:
    // - PlantVillage API
    // - Custom TensorFlow/PyTorch model
    // - Google Cloud Vision API with custom model
    // - AWS Rekognition with custom labels

    throw new Error('Real AI integration not implemented yet');
}
