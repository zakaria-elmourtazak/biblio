import { BaseEntity } from 'src/utils/based-entity';
import { Column, Entity, PrimaryColumn, Unique } from 'typeorm';

@Entity()
@Unique(['username'])
export class UserEntity extends BaseEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column()
  realm: string;

  @Column()
  username: string;

  @Column()
  email: string;
}
