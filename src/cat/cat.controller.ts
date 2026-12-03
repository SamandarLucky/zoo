import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service.js';

//localhost:3000/cat/greet
@Controller('cat')
export class CatController {
    constructor(private readonly catService: CatService) {}

    @Get()
    public getHello(): string {
        return this.catService.getHello();
    }
    @Get('greet')
    public getIntro(): string {
        return this.catService.getIntro();
    }
}
