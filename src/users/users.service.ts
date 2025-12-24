import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
      @InjectRepository(User)
      private userRepository: Repository<User>,
    ) {}


  async create(createUserDto: CreateUserDto) {
    // 🔐 Encriptar contraseña
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      saltRounds,
    );

    // Reemplazamos la contraseña original
    const userData = {
      ...createUserDto,
      password: hashedPassword,
      estado: createUserDto.estado ?? true,
      verificado: createUserDto.verificado ?? false,
    };

    // ⚠️ Aquí normalmente guardarías en la BD
    this.userRepository.save(userData);

    return {
      message: 'Usuario creado correctamente',
      user: userData,
    };
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
