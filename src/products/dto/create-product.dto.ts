import { Type } from 'class-transformer';
import {
  IsString,
  IsOptional,
  IsNumber,
  IsDecimal,
  IsEnum,
  IsDate,
  IsInt,
  IsPositive,
  IsUrl,
  IsNotEmpty,
} from 'class-validator';

export class CreateProductDto {
  @IsOptional()
  @IsString()
  sku?: string;

  @IsOptional()
  @IsString()
  codigo_barras?: string;

  @IsNotEmpty()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsInt()
  categoria_id?: number;

  @IsOptional()
  @IsInt()
  marca_id?: number;

  @IsOptional()
  @IsString()
  modelo?: string;

  @IsOptional()
  @IsInt()
  stock_actual?: number;

  @IsOptional()
  @IsInt()
  stock_minimo?: number;

  @IsOptional()
  @IsString()
  ubicacion_almacen?: string;

  @IsOptional()
  @Type(() => Number)
  precio_compra?: number;

  @IsNotEmpty()
  @Type(() => Number)
  precio_venta: number;

  @IsOptional()
  @IsString()
  moneda?: string;

  @IsOptional()
  @IsInt()
  impuesto_id?: number;

  @IsOptional()
  @Type(() => Number)
  descuento?: number;

  @IsOptional()
  @IsString()
  unidad_medida?: string;

  @IsOptional()
  @Type(() => Number)
  peso?: number;

  @IsOptional()
  @Type(() => Number)
  alto?: number;

  @IsOptional()
  @Type(() => Number)
  ancho?: number;

  @IsOptional()
  @Type(() => Number)
  largo?: number;

  @IsOptional()
  @IsString()
  color?: string;

  @IsOptional()
  @IsString()
  talla?: string;

  @IsOptional()
  @IsUrl()
  imagen_webp_url?: string;

  @IsOptional()
  @IsInt()
  proveedor_id?: number;

  @IsOptional()
  @Type(() => Date)
  fecha_caducidad?: Date;

  @IsOptional()
  @IsString()
  lote?: string;

  @IsOptional()
  @IsEnum(['activo', 'inactivo', 'discontinuado'])
  estado?: string;

  @IsOptional()
  @IsInt()
  usuario_creacion?: number;
}
