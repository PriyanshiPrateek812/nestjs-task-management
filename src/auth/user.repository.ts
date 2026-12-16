import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { DataSource, QueryFailedError, Repository } from 'typeorm';
import { User } from './user.entity.ts';
import { AuthCredentialsDto } from './dto/auth-credentials.dto.ts';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UserRepository extends Repository<User> {
  constructor(dataSource: DataSource) {
    super(User, dataSource.createEntityManager());
  }
  async createUser(authCredentialsDto: AuthCredentialsDto): Promise<void>{
    const { username, password } = authCredentialsDto;

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.create({
        username,
        password: hashedPassword,
    })
    try{
        await this.save(user);    
    }
    catch(error){
        if(error instanceof QueryFailedError && error.driverError.code==='23505'){
            //duplicate username
            throw new ConflictException('UserName already exists.');
        }
        else{
            throw new InternalServerErrorException();
        }
    }
    
  }
}