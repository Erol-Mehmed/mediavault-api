import { Body, Controller, Delete, Get, Put, UseGuards } from '@nestjs/common';
import { AppReviewsService } from './app-reviews.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth-guard';
import { UserDecorator } from '../auth/decorators/user-decorator';
import type { UserType } from '../auth/types/user.type';
import { CreateAppReviewDto } from './dto/create-app-review.dto';
import { AppRatingSummary, AppReview } from './app-review.model';

@Controller('app-reviews')
export class AppReviewsController {
  constructor(private readonly appReviewsService: AppReviewsService) {}

  @UseGuards(JwtAuthGuard)
  @Put('me')
  submitRating(
    @UserDecorator() user: UserType,
    @Body() dto: CreateAppReviewDto,
  ): Promise<AppReview> {
    return this.appReviewsService.submitRating(user.userId, dto.rating);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMyRating(@UserDecorator() user: UserType): Promise<AppReview | null> {
    return this.appReviewsService.getMyRating(user.userId);
  }

  @Get()
  getOverallRating(): Promise<AppRatingSummary> {
    return this.appReviewsService.getOverallRating();
  }

  @UseGuards(JwtAuthGuard)
  @Delete('me')
  deleteMyRating(@UserDecorator() user: UserType): Promise<void> {
    return this.appReviewsService.deleteMyRating(user.userId);
  }
}
