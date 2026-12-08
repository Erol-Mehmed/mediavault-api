import { Test, TestingModule } from '@nestjs/testing';
import { AppReviewsController } from './app-reviews.controller';
import { AppReviewsService } from './app-reviews.service';

describe('AppReviewsController', () => {
  let controller: AppReviewsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppReviewsController],
      providers: [AppReviewsService],
    }).compile();

    controller = module.get<AppReviewsController>(AppReviewsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
