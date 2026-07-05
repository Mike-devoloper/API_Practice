import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service';
import type {Request} from "express"

@Controller('dog')
export class DogController {
    constructor(private readonly dogService: DogService) {}

    @Get()
    public greet(): string {
        return this.dogService.greet()
    }

    @Get("introduce")
   public introduce(): string {
        return this.dogService.introduce()
    }

    @Get("getInfo/:id")
   public getInfo(@Param() params: any, @Query() query: any): string {
        console.log("params ",params )
        console.log("query ", query)
        return this.dogService.getInfo()
}

    @Post("edit")
    public modify(@Body() body: any): string {
        console.log("body ",body )
        return this.dogService.edit()
    }
}
