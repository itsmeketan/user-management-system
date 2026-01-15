import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { Query } from '@nestjs/common';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() body) {
    return this.userService.create(body);
  }

 @Get()
getAll(
  @Query('page') page = '1',
  @Query('limit') limit = '5',
) {
  return this.userService.findAll(
    Number(page),
    Number(limit),
  );
}

 @Get(':id')
getOne(@Param('id') id: string) {
  return this.userService.findOne(id);
}

  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.userService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.delete(id);
  }
 

}
