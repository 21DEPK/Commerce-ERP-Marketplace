import { Injectable } from "@nestjs/common";
import { PluginRegistryService } from "./plugin-registry.service";

@Injectable()
export class PluginsService {
  constructor(private registry: PluginRegistryService) {}

  getCatalog() {
    return this.registry.getCatalog();
  }
}
