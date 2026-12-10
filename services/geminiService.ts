import { GoogleGenAI, Type } from "@google/genai";

function getGeminiClient(): GoogleGenAI | null {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'undefined') {
        return null;
    }
    return new GoogleGenAI({ apiKey });
}

function extractFallbackFlags(combinedNotes: string): string[] {
    const lower = combinedNotes.toLowerCase();
    const fallbackFlags: string[] = [];
    if (lower.includes('diabetes')) fallbackFlags.push('Diabetes');
    if (lower.includes('blutverdünner') || lower.includes('blood thinner') || lower.includes('marcumar')) {
        fallbackFlags.push('Blutverdünner');
    }
    if (lower.includes('schwanger') || lower.includes('pregnan')) fallbackFlags.push('Schwangerschaft');
    if (lower.includes('allergie') || lower.includes('allerg')) fallbackFlags.push('Allergie gemeldet');

    return fallbackFlags.length > 0
        ? fallbackFlags
        : ['Medizinische Änderung gemeldet (Details siehe Notizen)'];
}

export async function analyzeHealthNotes(notes: string[]): Promise<string[]> {
    if (!notes || notes.length === 0) return [];

    const combinedNotes = notes.join('\n');
    const ai = getGeminiClient();

    if (!ai) {
        return extractFallbackFlags(combinedNotes);
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Analyze the following health notes provided by a client during check-in at a cosmetic/medical studio. 
Extract any critical medical flags that the practitioner should be aware of (e.g., allergies, new medications, pregnancies, recent surgeries, chronic conditions).
Return ONLY a JSON array of strings, where each string is a concise medical flag in German. If there are no critical flags, return an empty array.

Health Notes:
${combinedNotes}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING,
                    },
                    description: "Array of critical medical flags in German.",
                },
            },
        });

        const jsonStr = response.text?.trim();
        if (jsonStr) {
            return JSON.parse(jsonStr);
        }
        return [];
    } catch (error) {
        console.warn("Falling back to local clinical keyword matching:", error);
        return extractFallbackFlags(combinedNotes);
    }
}
