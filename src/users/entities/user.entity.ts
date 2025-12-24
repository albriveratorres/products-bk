import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

@Entity('usuarios')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  apellido: string;

  @Column({ unique: true })
  email: string;

  @Column()
  telefono: string;

  @Column({ select: false })
  password: string;

  @Column({ type: 'int', nullable: true })
  roles: number;

  @Column({ default: true })
  estado: boolean;

  @Column({ default: false })
  verificado: boolean;

  @Column({ nullable: true })
  token_verificacion: string;

  @CreateDateColumn()
  fecha_registro: Date;

  @UpdateDateColumn()
  ultimo_login: Date;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_creacion: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  fecha_actualizacion: Date;

  @Column({ default: true })
  isActive: boolean;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt?: Date;

  @Column({ type: 'int', nullable: true })
  usuario_creacion: number;
}
