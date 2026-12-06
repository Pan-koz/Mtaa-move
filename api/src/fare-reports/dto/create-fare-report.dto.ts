import {
  IsNumber,
  IsPositive,
  IsString,
  IsUUID,
  Max,
} from 'class-validator';

export class CreateFareReportDto {
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(10000)
  amount: number;

  @IsUUID()
  routeId: string;

  @IsUUID()
  originStageId: string;

  @IsUUID()
  destinationStageId: string;
}
