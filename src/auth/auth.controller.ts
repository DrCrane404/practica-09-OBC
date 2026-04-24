import { Controller, Get, Post, Body, Patch, Param, Delete, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { loginUserDto } from './dto/login-user.dto';
import { User } from './entities/users.entity';
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  //Ruta no protegida
  @ApiBody({type:CreateUserDto})
  @ApiCreatedResponse({type:User, description:"Cuando el registro esta completo"})
  @ApiBadRequestResponse({description:"Cuando falta un campo, o el formato es incorrecto "})
  @ApiConflictResponse({description:'Correo inexistente'})
  @Post('/register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }
  //Ruta no protegida - todos los clientes o usuarios pueden hacer login
  @ApiBody({type: loginUserDto}) // Indica que requiere un body
  @ApiCreatedResponse({description: 'Cuando el acceso es correcto', schema: {example: {token: 'Token generado'}}})
  @ApiNotFoundResponse({description: 'Usuario no encontrado'})
  @ApiUnauthorizedResponse({description: 'Contraseña incorrecta'})
  @Post('/login')
  login(@Body() loginUserDto: loginUserDto) {
    return this.authService.login(loginUserDto);
  }
  //Ruta a endpoint protegido que requiere un token
  //Para ver el perfil de un usuario, se requiere su token
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get('/profile')
  profile(@Request() req){
    return "Estas viendo perfil protejido por un token valido del usuario: " + req.user
  }
}
