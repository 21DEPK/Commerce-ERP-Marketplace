import { Module } from "@nestjs/common";
import { PluginsController } from "./plugins.controller";
import { PluginsService } from "./plugins.service";
import { PluginRegistryService } from "./plugin-registry.service";

@Module({
  controllers: [PluginsController],
  providers: [PluginsService, PluginRegistryService],
  exports: [PluginRegistryService],
})
export class PluginsModule {}
