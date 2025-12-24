import { IsString, IsEmail, IsOptional, IsBoolean, IsArray, MinLength, IsNumber } from 'class-validator';

export class CreateUserDto {
  @IsString()
  nombre: string;

  @IsString()
  apellido: string;

  @IsEmail()
  email: string;

  @IsString()
  telefono: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsNumber()
  roles?: number;

  @IsBoolean()
  @IsOptional()
  estado?: boolean;

  @IsBoolean()
  @IsOptional()
  verificado?: boolean;

  @IsOptional()
  @IsString()
  token_verificacion?: string;

  @IsOptional()
  usuario_creacion?: number;
}
