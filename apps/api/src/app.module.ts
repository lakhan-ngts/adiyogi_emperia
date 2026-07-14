import { Module } from '@nestjs/common';
import { AppController } from './app.controller';

/**
 * NEXT PHASE — this is where the Node.js + MongoDB backend will live
 * (Mongoose models, REST controllers, admin panel). For the current
 * frontend-only milestone it is intentionally empty: the web app talks to a
 * swappable mock-data layer (apps/web/src/data), not to this service.
 */
@Module({
  controllers: [AppController],
})
export class AppModule {}
