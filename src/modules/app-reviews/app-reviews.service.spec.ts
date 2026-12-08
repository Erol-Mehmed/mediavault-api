import { Test, TestingModule } from '@nestjs/testing';
import { AppReviewsService } from './app-reviews.service';

describe('AppReviewsService', () => {
  let service: AppReviewsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppReviewsService],
    }).compile();

    service = module.get<AppReviewsService>(AppReviewsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
