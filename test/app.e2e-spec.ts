import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { MessagesService } from '../src/messages/messages.service';

describe('Orchestrator (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(MessagesService)
      .useValue({
        create: jest.fn().mockResolvedValue({
          type: 'message',
          reply: 'Mocked orchestrator reply',
          backend: 'agent-service',
          mode: 'support',
          reason: 'test',
        }),
      })
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect((res) => {
        expect(res.body.service).toBe('agent-orchestrator');
      });
  });

  it('/api/v1/messages (POST)', () => {
    return request(app.getHttpServer())
      .post('/api/v1/messages')
      .send({ message: 'Hello' })
      .expect(201)
      .expect((res) => {
        expect(res.body.reply).toBe('Mocked orchestrator reply');
      });
  });
});
