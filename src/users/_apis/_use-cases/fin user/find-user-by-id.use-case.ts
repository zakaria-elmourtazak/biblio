import { Injectable } from '@nestjs/common';
import { FindUserByIdResponseDto } from './response';
import { UserRepo } from 'src/users/_business/user.repo';

@Injectable()
export class FindUserByIdUseCase {
  constructor(private userRepo: UserRepo) {}

  async run(data: { id: string }): Promise<FindUserByIdResponseDto> {
    const user = await this.userRepo.findById(data.id);

    return FindUserByIdResponseDto.from(user);
  }
}
