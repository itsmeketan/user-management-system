import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schema/user.schema';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  create(userData) {
    return this.userModel.create(userData);
  }

  async findAll(page: number, limit: number) {
  const skip = (page - 1) * limit;

  const users = await this.userModel
    .find()
    .sort({ _id: -1 })
    .skip(skip)
    .limit(limit);

  const totalUsers = await this.userModel.countDocuments();

  return {
    data: users,
    totalUsers,
    currentPage: page,
    totalPages: Math.ceil(totalUsers / limit),
  };
}
findOne(id: string) {
  return this.userModel.findById(id);
}


  update(id: string, data) {
    return this.userModel.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
