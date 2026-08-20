export default () => ({
  port: parseInt(process.env.PORT ?? '4000', 10),
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:3001',
  services: {
    agentServiceUrl:
      process.env.AGENT_SERVICE_URL ?? 'http://localhost:3000',
    ragServiceUrl: process.env.RAG_SERVICE_URL ?? 'http://localhost:8001',
    crewServiceUrl: process.env.CREW_SERVICE_URL ?? 'http://localhost:8002',
  },
});
