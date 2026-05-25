import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import type { Role } from "@commerce/shared-types";

export class RegisterDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsOptional()
  @IsEnum(["customer", "seller", "admin"])
  role?: Role;
}
