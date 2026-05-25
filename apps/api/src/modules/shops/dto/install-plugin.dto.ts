import { IsObject, IsOptional, IsString } from "class-validator";

export class InstallPluginDto {
  @IsString()
  pluginId!: string;

  @IsOptional()
  @IsObject()
  config?: Record<string, unknown>;
}
