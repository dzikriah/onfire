'use server';

import {
  aiCulturalConsultantPersonalizedRecommendations,
} from '@/ai/flows/ai-cultural-consultant-personalized-recommendations';
import type { PersonalizedRecommendationsInput } from '@/ai/schemas';
import { progressData } from '@/lib/data';

export type RecommendationState = {
  message: string;
  summary?: string;
  recommendations?: string[];
  isError: boolean;
};

export async function getRecommendations(): Promise<RecommendationState> {
  try {
    const aiInput: PersonalizedRecommendationsInput = {
      userHistory: progressData.userHistoryForAI,
      desiredCulturalContext: 'Overall professional communication'
    };
    const result = await aiCulturalConsultantPersonalizedRecommendations(aiInput);

    return {
      message: "Recommendations generated successfully.",
      summary: result.summary,
      recommendations: result.recommendations,
      isError: false,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Failed to get recommendations from AI. Please try again.",
      isError: true,
    };
  }
}
