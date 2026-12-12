import { Controller, Get } from '@nestjs/common';

import { SaccosService } from './saccos.service.js';

@Controller('saccos')
export class SaccosPublicController {
  constructor(private readonly saccosService: SaccosService) {}

  @Get('directory')
  findPublic(): Promise<
    {
      id: string;
      name: string;
      phone: string | null;
      email: string | null;
      address: string | null;
    }[]
  > {
    return this.saccosService.findPublic();
  }
}