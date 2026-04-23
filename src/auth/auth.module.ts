import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from './entities/users.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';


@Module({
  imports: [
      TypeOrmModule.forFeature([User]),
      JwtModule.register({
      global: true,
      secret: "Frase secreta para generar token",
      signOptions: { expiresIn: '60s'},
    }),],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
