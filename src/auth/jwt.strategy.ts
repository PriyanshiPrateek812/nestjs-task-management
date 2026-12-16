import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserRepository } from "./user.repository.ts";
import { User } from "./user.entity.ts";
import { JwtPayload } from "./jwt-payload.interface.ts";
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(private readonly userRepository: UserRepository){
        super({
            secretOrKey: 'topSecret51',
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        })
    }

    async validate(payload: JwtPayload): Promise<User> {
        const user = await this.userRepository.findOne({
            where: { username: payload.username },
        });

        if (!user) {
            throw new UnauthorizedException();
        }

        return user;
    }
}