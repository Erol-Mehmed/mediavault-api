import { PartialType } from '@nestjs/mapped-types';
import { CreateAppReviewDto } from './create-app-review.dto';

export class UpdateAppReviewDto extends PartialType(CreateAppReviewDto) {}
