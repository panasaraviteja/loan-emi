import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
  const BACKEND_PORT = process.env.BACKEND_PORT ? parseInt(process.env.BACKEND_PORT, 10) : 3006;
  const BACKEND_HOST = process.env.BACKEND_HOST || '127.0.0.1';

  app.enableCors({
    origin: FRONTEND_URL,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(BACKEND_PORT, BACKEND_HOST);
  console.log(`NestJS backend running on http://${BACKEND_HOST}:${BACKEND_PORT}`);
}

bootstrap();
