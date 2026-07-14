import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  // Placeholder health endpoint so the scaffold boots. Real routes (matches,
  // leagues, auth, subscriptions) arrive with the MongoDB backend later.
  @Get('/health')
  health() {
    return { status: 'ok', service: 'adiyogi-emperia-api', phase: 'scaffold' };
  }
}
