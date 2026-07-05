import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    greet(): string {
        return 'Myew Myew Haha!';
      }

      introduce(): string {
        return 'Hello my name is Koko';
      }

      getInfo(): string {
        return 'Hello my name is Koko and I am 3 years old';
      }
}

