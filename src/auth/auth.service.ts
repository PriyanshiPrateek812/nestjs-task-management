import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserRepository } from './user.repository.ts';
import { AuthCredentialsDto } from './dto/auth-credentials.dto.ts';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './jwt-payload.interface.ts';

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UserRepository, private jwtService: JwtService) {}
  
  async signUp(authCredentialsDto: AuthCredentialsDto): Promise<void>{
    return this.usersRepository.createUser(authCredentialsDto);
  }

  async signIn(authCrentialsDto: AuthCredentialsDto): Promise<{accessToken: string}>{
    const {username, password} = authCrentialsDto;
    const user = await this.usersRepository.findOne({where: {username}});
    if(user && (await bcrypt.compare(password, user.password))){
      const payload: JwtPayload = { username };
      const accessToken: string = await this.jwtService.sign(payload);
      return {accessToken}; // jwt.io to decrypt
    }
    else{
      throw new UnauthorizedException('Please check your login credentials');
    }
  }

}
