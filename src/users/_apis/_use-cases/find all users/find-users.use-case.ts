import { Injectable } from '@nestjs/common';
import { FindAllUsersResponseDto } from './response';
import { UserRepo } from 'src/users/_business/user.repo';

@Injectable()
export class FindAllUsersUseCase {
  constructor(private userRepo: UserRepo) {}

  async run(): Promise<FindAllUsersResponseDto> {
    const users = await this.userRepo.findAll();

    return FindAllUsersResponseDto.from(users);
  }
}
