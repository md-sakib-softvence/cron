import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Listening on a port so the application stays alive
  await app.listen(3010);

  console.log('Cron server running on port 3010');
}
bootstrap();
