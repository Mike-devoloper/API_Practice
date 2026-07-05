import { Controller, Get, Param, Req } from '@nestjs/common';
import { CatService } from './cat.service';


@Controller('cat')
export class CatController {
    constructor(private readonly appService: CatService) {}

 @Get()
  greet(): string {
    return this.appService.greet();
  }
  @Get('introduce')
  introduce(): string {
    return this.appService.introduce();
  }

  @Get("getInfo/:id")
  getInfo(@Req() request: any): string {
    console.log("request => ", request)
    return this.appService.getInfo();
  }
}
