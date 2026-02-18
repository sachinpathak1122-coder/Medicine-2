
import { GoogleGenAI, Type } from "@google/genai";
import { Medicine, Category, FormFactor, MatchResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchMedicineDetails(name: string): Promise<Partial<Medicine>> {
  const prompt = `Fetch professional medical information for the medicine: ${name}. 
  Provide structured data including common uses, benefits, drug class, active ingredients, common side effects, warnings, and alternatives. 
  Also provide 2-3 trusted medical reference URLs (like drugs.com, webmd.com, or medlineplus.gov).
  Categorize it as one of: Antibiotic, Steroid, Painkiller, Allergy, OTC, Prescription, or General.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          uses: { type: Type.STRING },
          benefits: { type: Type.STRING },
          drug_class: { type: Type.STRING },
          ingredients: { type: Type.STRING },
          side_effects: { type: Type.STRING },
          warnings: { type: Type.STRING },
          alternatives: { type: Type.STRING },
          category: { type: Type.STRING, description: "Must be one of: Antibiotic, Steroid, Painkiller, Allergy, OTC, Prescription, General" },
          reference_links: { type: Type.ARRAY, items: { type: Type.STRING } },
          symptoms_keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Keywords of symptoms this treats" }
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return {
      ...data,
      name: name,
      category: data.category as Category || Category.GENERAL
    };
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not fetch structured data for this medicine.");
  }
}

export async function matchSymptomsWithMedicines(
  userSymptoms: string[], 
  storedMedicines: Medicine[]
): Promise<MatchResult[]> {
  if (storedMedicines.length === 0) return [];

  const medicinesText = storedMedicines.map(m => `ID: ${m.id}, Name: ${m.name}, Treats: ${m.uses}, Keywords: ${m.symptoms_keywords.join(', ')}`).join('\n');
  const symptomsText = userSymptoms.join(', ');

  const prompt = `Given the user symptoms: "${symptomsText}", identify which of the following medicines might be relevant. 
  Rank them by relevance percentage (0-100).
  Only include medicines that have a match > 0.
  
  Medicines Database:
  ${medicinesText}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            medicineId: { type: Type.STRING },
            matchPercentage: { type: Type.NUMBER },
            reason: { type: Type.STRING }
          },
          required: ["medicineId", "matchPercentage", "reason"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse matching results:", error);
    return [];
  }
}
