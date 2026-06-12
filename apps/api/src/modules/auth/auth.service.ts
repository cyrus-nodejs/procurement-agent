import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import {InjectModel} from '@nestjs/mongoose'
import {User, UserDocument} from '../../schemas/user.schema'
import {JwtService} from '@nestjs/jwt'
import {Model} from 'mongoose'
import {RegisterDto} from './dto/register.dto'
import {LoginDto} from './dto/login.dto'
 
@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel:
      Model<User>,

    private readonly jwtService:
      JwtService,
  ) {}

  async register(
    dto: RegisterDto,
  ) {
    const hashedPassword =
      await bcrypt.hash(
        dto.password,
        12,
      );

    const user =
      await this.userModel.create({
        ...dto,
        password:
          hashedPassword,
      });

    return this.generateToken(
      user,
    );
  }

  async login(
    dto: LoginDto,
  ) {
    const user =
      await this.userModel.findOne({
        email: dto.email,
      });

    if (!user) {
      throw new UnauthorizedException();
    }

    const isValid =
      await bcrypt.compare(
        dto.password,
        user.password,
      );

    if (!isValid) {
      throw new UnauthorizedException();
    }

    return this.generateToken(
      user,
    );
  }

  generateToken(
    user: UserDocument,
  ) {
    const payload = {
      sub: user._id,

      email: user.email,

      role: user.role,
    };

    return {
      accessToken:
        this.jwtService.sign(
          payload,
        ),

      user: {
        id: user._id,

        email: user.email,

        role: user.role,
      },
    };
  }
}