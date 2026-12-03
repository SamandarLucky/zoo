import { Controller, Get, Param, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service.js';
import type { Request, Response } from 'express';

@Controller('dog')
export class DogController {
    constructor(private readonly dogService: DogService) {}

    @Get()
        public getHello(): string {
            return this.dogService.getHello();
        }
    @Get('greet/:id')
        public getIntro(@Param('id') id: string, @Query() query: any): string {
            console.log("id", id);
            console.log("query", query);
            return this.dogService.getIntro();
            
        }
    }

