import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Delete,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(@Body() dto: CreatePostDto) {
    return this.postsService.createPost(dto);
  }

  @Get('community/:communityId')
  findByCommunity(@Param('communityId', ParseIntPipe) communityId: number) {
    return this.postsService.findAllByCommunity(communityId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.deletePost(id);
  }
}
