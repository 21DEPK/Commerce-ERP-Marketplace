import { Controller, Get } from "@nestjs/common";
import { PluginsService } from "./plugins.service";

@Controller("plugins")
export class PluginsController {
  constructor(private plugins: PluginsService) {}

  @Get("catalog")
  catalog() {
    return this.plugins.getCatalog();
  }
}
