export class UserResponseDto {
    id: string;
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    roles: string[];
    estado: boolean;
    verificado: boolean;
    fecha_registro: Date;
    ultimo_login: Date;
    fecha_creacion: Date;
    fecha_actualizacion: Date;
    isActive: boolean;
    deletedAt?: Date;
  }
  