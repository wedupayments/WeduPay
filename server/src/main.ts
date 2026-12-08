import 'reflect-metadata';
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.enableCors({
        // Never origin: '*' here — an explicit allow-list is required so a browser
        // only lets your own frontend (not some other site) send cookies/auth
        // headers to this API.
        origin: process.env.ALLOWED_ORIGINS?.split(','),
    });

    await app.listen(process.env.PORT ?? 4000);
}

bootstrap();