import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// NEXT PHASE service. Runs standalone on its own port; not wired to the SPA yet.
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  await app.listen(process.env.API_PORT ? Number(process.env.API_PORT) : 3001);
}
bootstrap();
