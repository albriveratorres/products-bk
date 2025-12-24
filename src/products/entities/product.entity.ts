import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id_producto: number;

  @Column({ type: 'varchar', length: 50, unique: true, nullable: true })
  sku: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  codigo_barras: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'int', nullable: true })
  categoria_id: number;

  @Column({ type: 'int', nullable: true })
  marca_id: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  modelo: string;

  @Column({ type: 'int', default: 0 })
  stock_actual: number;

  @Column({ type: 'int', default: 0 })
  stock_minimo: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  ubicacion_almacen: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  precio_compra: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio_venta: number;

  @Column({ type: 'char', length: 3, default: 'MXN' })
  moneda: string;

  @Column({ type: 'int', nullable: true })
  impuesto_id: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0.0 })
  descuento: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  unidad_medida: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  peso: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  alto: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  ancho: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  largo: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  color: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  talla: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  imagen_webp_url: string;

  @Column({ type: 'int', nullable: true })
  proveedor_id: number;

  @Column({ type: 'date', nullable: true })
  fecha_caducidad: Date;

  @Column({ type: 'varchar', length: 50, nullable: true })
  lote: string;

  @Column({
    type: 'enum',
    enum: ['activo', 'inactivo', 'discontinuado'],
    default: 'activo',
  })
  estado: string;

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
