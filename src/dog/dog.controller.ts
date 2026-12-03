import { Body, Controller, Get, Param, Post, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service.js';


@Controller('dog')
export class DogController {
    constructor(private readonly dogService: DogService) {}

    @Get()
        public getHello(): string {
            return this.dogService.getHello();
        }

    @Post('edit')
        public modifyDetail(@Body() body: any) : string {
            console.log("body", body);
            return this.dogService.modifyDetail();
            
        }

    @Get('greet/:id')
        public getIntro(@Param('id') id: string, @Query() query: any): string {
            console.log("id", id);
            console.log("query", query);
            return this.dogService.getIntro();
            
        }
    }

