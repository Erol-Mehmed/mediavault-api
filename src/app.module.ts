import { Module } from '@nestjs/common';
import { MediaModule } from './modules/media/media.module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import config from './config';
import { envValidationSchema } from './common/config/env.validation';
import { AppReviewsModule } from './modules/app-reviews/app-reviews.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: config,
      validationSchema: envValidationSchema,
    }),
    MediaModule,
    UsersModule,
    AuthModule,
    AppReviewsModule,
  ],
})
export class AppModule {}
