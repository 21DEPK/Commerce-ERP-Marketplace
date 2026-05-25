import { IsInt, IsOptional, IsString } from "class-validator";

export class AdjustInventoryDto {
  @IsString()
  productId!: string;

  @IsInt()
  quantityDelta!: number;

  @IsOptional()
  @IsString()
  reason?: string;
}
