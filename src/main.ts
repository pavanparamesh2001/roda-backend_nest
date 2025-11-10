import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Enable CORS (optional but usually needed for frontend connection)
  app.enableCors();
// Enable global validation
  app.useGlobalPipes(new ValidationPipe());
  // Serve static files from the /public folder
  app.useStaticAssets(join(__dirname, '..', 'public'), {
    prefix: '/public/', // files will be available at http://localhost:3000/public/...
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log(`🚀 Server running on http://localhost:${process.env.PORT ?? 3000}`);
}
bootstrap();
