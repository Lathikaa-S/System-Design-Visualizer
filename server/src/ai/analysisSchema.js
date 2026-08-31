import { z } from 'zod';

const issue = z.object({ title: z.string().min(1).max(160), explanation: z.string().min(1).max(800), severity: z.enum(['error', 'warning', 'info']), affectedComponents: z.array(z.string().max(80)).max(20) }).strict();
const recommendation = z.object({ title: z.string().min(1).max(160), explanation: z.string().min(1).max(800), priority: z.enum(['high', 'medium', 'low']) }).strict();
export const analysisSchema = z.object({ summary: z.string().min(1).max(1200), strengths: z.array(z.string().max(500)).max(10), criticalIssues: z.array(issue).max(10), recommendations: z.array(recommendation).max(10), scalability: z.array(z.string().max(500)).max(10), reliability: z.array(z.string().max(500)).max(10), security: z.array(z.string().max(500)).max(10), tradeOffs: z.array(z.string().max(500)).max(10) }).strict();

const stringList = { type: 'array', maxItems: 10, items: { type: 'string', maxLength: 500 } };
export const analysisJsonSchema = {
  type: 'object', additionalProperties: false,
  required: ['summary', 'strengths', 'criticalIssues', 'recommendations', 'scalability', 'reliability', 'security', 'tradeOffs'],
  properties: {
    summary: { type: 'string', maxLength: 1200 }, strengths: stringList,
    criticalIssues: { type: 'array', maxItems: 10, items: { type: 'object', additionalProperties: false, required: ['title', 'explanation', 'severity', 'affectedComponents'], properties: { title: { type: 'string', maxLength: 160 }, explanation: { type: 'string', maxLength: 800 }, severity: { type: 'string', enum: ['error', 'warning', 'info'] }, affectedComponents: { type: 'array', maxItems: 20, items: { type: 'string', maxLength: 80 } } } } },
    recommendations: { type: 'array', maxItems: 10, items: { type: 'object', additionalProperties: false, required: ['title', 'explanation', 'priority'], properties: { title: { type: 'string', maxLength: 160 }, explanation: { type: 'string', maxLength: 800 }, priority: { type: 'string', enum: ['high', 'medium', 'low'] } } } },
    scalability: stringList, reliability: stringList, security: stringList, tradeOffs: stringList,
  },
};
