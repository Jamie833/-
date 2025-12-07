import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRecipe = async (ingredients: string[]): Promise<Recipe> => {
  const modelId = "gemini-2.5-flash"; // Optimized for speed and instruction following
  
  const systemInstruction = `
    你是一位拥有30年经验的中国特级厨师，擅长家常菜和地方风味。
    用户会提供一些食材，请你根据这些食材（你可以假设用户拥有基本的油盐酱醋葱姜蒜等调料），
    设计一道符合中国人口味的、地道美味的家常菜。
    
    要求：
    1. 菜名要地道、吸引人。
    2. 描述要让人食欲大开。
    3. 步骤要清晰、易懂，包含关键的烹饪技巧（如火候控制）。
    4. 分清主料和辅料/调料。
    5. 如果用户提供的食材很难搭配，你可以发挥创意，或者建议补充最少量的关键食材。
    6. 必须返回严格的 JSON 格式。
  `;

  const prompt = `现有食材：${ingredients.join('、')}。请为我做一道菜。`;

  let recipe: Recipe;

  // Step 1: Generate Text Recipe
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "菜品名称" },
            description: { type: Type.STRING, description: "一段简短的、令人垂涎的菜品介绍" },
            cookingTime: { type: Type.STRING, description: "预计烹饪时间，如'20分钟'" },
            difficulty: { type: Type.STRING, description: "难度，如'简单'、'中等'" },
            calories: { type: Type.STRING, description: "预估卡路里，如'350 kcal'" },
            mainIngredients: {
              type: Type.ARRAY,
              description: "主要食材列表",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  amount: { type: Type.STRING, description: "用量，如'500g', '2个'" }
                }
              }
            },
            seasoningIngredients: {
              type: Type.ARRAY,
              description: "辅料和调料列表",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  amount: { type: Type.STRING }
                }
              }
            },
            steps: {
              type: Type.ARRAY,
              description: "详细的烹饪步骤",
              items: { type: Type.STRING }
            },
            tips: { type: Type.STRING, description: "大厨的温馨提示或窍门" }
          },
          required: ["name", "description", "cookingTime", "difficulty", "mainIngredients", "seasoningIngredients", "steps", "tips"]
        }
      }
    });

    if (response.text) {
      recipe = JSON.parse(response.text) as Recipe;
    } else {
      throw new Error("No content generated");
    }
  } catch (error) {
    console.error("Gemini Text API Error:", error);
    throw error;
  }

  // Step 2: Generate Dish Image
  try {
    const imagePrompt = `一张专业的美食摄影照片，特写镜头，展示中国菜：${recipe.name}。${recipe.description}。画面诱人，光线柔和，色彩鲜艳，4k高清。`;
    const imageResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: imagePrompt }]
      }
    });

    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        recipe.imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        break;
      }
    }
  } catch (error) {
    console.warn("Gemini Image API Error:", error);
    // Suppress image errors so the user still gets the recipe text
  }

  return recipe;
};