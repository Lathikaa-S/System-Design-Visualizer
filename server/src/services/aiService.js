import OpenAI from 'openai';
import AppError from '../errors/AppError.js';
import { buildArchitecturePrompt } from '../ai/architecturePrompt.js';
import { analysisJsonSchema, analysisSchema } from '../ai/analysisSchema.js';

const MODEL = 'gpt-4.1-mini';

export function createAiService({ apiKey = process.env.OPENAI_API_KEY, client } = {}) {
  return {
    async analyzeArchitecture(project, validationResults) {
      if (!apiKey && !client) throw new AppError(503, 'AI analysis is not configured. Add OPENAI_API_KEY to the server environment.');
      const openai = client || new OpenAI({ apiKey });
      try {
        const response = await openai.responses.create({ model: MODEL, input: buildArchitecturePrompt(project, validationResults), text: { format: { type: 'json_schema', name: 'architecture_analysis', strict: true, schema: analysisJsonSchema } } });
        return {
          analysis: analysisSchema.parse(JSON.parse(response.output_text)),
          usage: { model: MODEL, inputTokens: response.usage?.input_tokens ?? null, outputTokens: response.usage?.output_tokens ?? null, totalTokens: response.usage?.total_tokens ?? null },
        };
      } catch (error) {
        console.error('AI analysis provider failure:', error.message);
        throw new AppError(502, 'AI analysis failed. Please try again.');
      }
    },
  };
}

export const analyzeArchitecture = (...arguments_) => createAiService().analyzeArchitecture(...arguments_);
