import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('posts')
export class Post {

    @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  communityId: number; // ID remoto del servicio de comunidades

  @Column()
  userId: string; // ID remoto del servicio de usuarios

  @Column()
  title: string;

  @Column('text')
  content: string;

  @CreateDateColumn()
  createdAt: Date;

}
