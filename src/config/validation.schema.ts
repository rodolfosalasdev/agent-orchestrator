import * as Joi from 'joi';

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(4000),
  CORS_ORIGIN: Joi.string().default('http://localhost:3001'),
  AGENT_SERVICE_URL: Joi.string().uri().default('http://localhost:3000'),
  RAG_SERVICE_URL: Joi.string().uri().default('http://localhost:8001'),
  CREW_SERVICE_URL: Joi.string().uri().default('http://localhost:8002'),
});
