import { Get, Injectable, Post } from '@nestjs/common';

@Injectable()
export class DogService {
    @Get()
    greet():string {
        return "Woof Woof"
    }

    @Get()
    introduce():string {
        return "Woof Woof I am Rex"
    }

    @Get()
    getInfo(): string {
        return "Woof My name is Rex and I am 22 years old"
    }

    @Post("edit")
    edit(): string {
        return "Successfully modified"
    }
}
