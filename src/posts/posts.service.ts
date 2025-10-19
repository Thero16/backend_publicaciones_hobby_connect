import { Injectable, NotFoundException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { firstValueFrom } from 'rxjs';
import { AxiosResponse } from 'axios';
import { HttpService } from '@nestjs/axios'; 


@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
    private readonly httpService: HttpService, // para validar comunidad remota
  ) {}

  async createPost(dto: CreatePostDto) {
  const response: AxiosResponse<any> = await firstValueFrom(
    this.httpService.get<any>(`http://localhost:3001/communities/${dto.communityId}`),
  );

  const community = response.data;

  if (!community) throw new NotFoundException('Community not found');

  const post = this.postsRepository.create(dto);
  return this.postsRepository.save(post);
  }

  findAllByCommunity(communityId: number) {
    return this.postsRepository.find({
      where: { communityId },
      order: { createdAt: 'DESC' },
    });
  }

  async deletePost(id: string) {
    const post = await this.postsRepository.findOne({ where: { id } });
    if (!post) throw new NotFoundException('Post not found');
    return this.postsRepository.remove(post);
  }
}
