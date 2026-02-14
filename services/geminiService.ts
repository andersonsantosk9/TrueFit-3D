import { GoogleGenAI } from "@google/genai";
import { FitAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using a multimodal capable model for image analysis
const MODEL_NAME = 'gemini-2.5-flash-image';

export const analyzeFit = async (
  imageBase64: string | null,
  height: string,
  weight: string,
  garmentType: string,
  preferences: string
): Promise<FitAnalysisResult> => {
  
  try {
    const prompt = `
      Atue como um alfaiate profissional e consultor de moda com IA (TrueFit 3D).
      
      Analise os dados fornecidos para recomendar o tamanho ideal e o caimento para o usuário.
      Se uma imagem foi fornecida, faça uma estimativa visual das medidas corporais principais (Scan Corporal).
      
      Dados do Usuário:
      - Altura: ${height} cm
      - Peso: ${weight} kg
      - Peça de roupa desejada: ${garmentType}
      - Preferência de caimento: ${preferences}
      ${imageBase64 ? '- Uma foto do corpo/referência foi fornecida.' : '- Nenhuma foto fornecida.'}

      Por favor, forneça uma resposta estruturada em JSON (sem markdown de código) com as seguintes chaves:
      {
        "sizeRecommendation": "Ex: M, G, 42, etc.",
        "confidence": 0 a 100 (número inteiro),
        "fitAnalysis": "Uma explicação detalhada de como a peça ficará no corpo (ombros, cintura, comprimento) baseada nas medidas estimadas.",
        "styleAdvice": "Dica de estilo adicional para este tipo de corpo e peça.",
        "estimatedMeasurements": {
          "shoulders": "Estimativa em cm (ex: '45-48 cm')",
          "chest": "Estimativa em cm",
          "waist": "Estimativa em cm",
          "hips": "Estimativa em cm"
        }
      }
    `;

    const parts: any[] = [{ text: prompt }];

    if (imageBase64) {
      // Clean the base64 string if it contains the header
      const base64Data = imageBase64.split(',')[1] || imageBase64;
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Data
        }
      });
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: parts
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text || "{}";
    const json = JSON.parse(text);

    return {
      sizeRecommendation: json.sizeRecommendation || "N/A",
      confidence: json.confidence || 0,
      fitAnalysis: json.fitAnalysis || "Não foi possível analisar o caimento.",
      styleAdvice: json.styleAdvice || "Sem dicas no momento.",
      estimatedMeasurements: json.estimatedMeasurements
    };

  } catch (error) {
    console.error("Erro na análise Gemini:", error);
    throw new Error("Falha ao processar a análise de caimento. Verifique sua chave API ou tente novamente.");
  }
};

export const generateTryOnPreview = async (
  garmentType: string,
  userDescription: string, 
  preference: string
): Promise<string | null> => {
  try {
    // Construct a prompt for the avatar generation
    const prompt = `
      Create a high-quality, photorealistic fashion lookbook image of a person matching this description: 
      ${userDescription}.
      
      The person is wearing: ${garmentType}.
      Fit style: ${preference}.
      
      Setting: A clean, modern, well-lit minimalist fitting room or studio background.
      Shot: Full body or 3/4 shot. 
      Style: Professional fashion photography, 4k, highly detailed textures of the fabric.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4", 
        }
      }
    });

    // Extract image from response
    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
           return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (e) {
    console.error("Try-on generation failed", e);
    return null;
  }
};