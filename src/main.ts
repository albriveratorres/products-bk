import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { envs } from './config';
import { StripDeletedAtInterceptor } from './common/interceptors/strip-deleted-at.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('API del proyecto')
    .setDescription('API para gestionar  proyecto (NestJS + TypeORM)')
    .setVersion('1.0')
    .addTag('products') // aqui montaremos los demas tags
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('', app, document);

  app.setGlobalPrefix('api');
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina propiedades que no estén en el DTO
      forbidNonWhitelisted: true, // lanza error si mandas campos no definidos
      transform: true, // transforma tipos (string -> number, etc.)
    }),
  );
  app.useGlobalInterceptors(new StripDeletedAtInterceptor());

  await app.listen(envs.port ?? 3000);
}
bootstrap();
