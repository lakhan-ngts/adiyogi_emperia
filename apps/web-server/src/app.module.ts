import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

/**
 * The web-server's only job this milestone is to serve the built React SPA
 * (apps/web/dist) and fall back to index.html for client-side routes.
 *
 * The future Node.js + MongoDB backend lives in a *separate* service (apps/api),
 * so nothing here talks to a database. When the backend arrives, the SPA will
 * call its REST API; this host stays a thin static server.
 */
@Module({
  imports: [
    ServeStaticModule.forRoot({
      // apps/web-server/dist/main.js -> ../../web/dist
      rootPath: join(__dirname, '..', '..', 'web', 'dist'),
      // Let React Router own the URLs: unknown paths fall through to index.html.
      serveStaticOptions: { fallthrough: true },
      exclude: ['/api/(.*)'],
    }),
  ],
})
export class AppModule {}
