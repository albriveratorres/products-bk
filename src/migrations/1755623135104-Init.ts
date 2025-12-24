import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1755623135104 implements MigrationInterface {
    name = 'Init1755623135104'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`product\` (\`id_producto\` int NOT NULL AUTO_INCREMENT, \`sku\` varchar(50) NULL, \`codigo_barras\` varchar(100) NULL, \`nombre\` varchar(255) NOT NULL, \`descripcion\` text NULL, \`categoria_id\` int NULL, \`marca_id\` int NULL, \`modelo\` varchar(100) NULL, \`stock_actual\` int NOT NULL DEFAULT '0', \`stock_minimo\` int NOT NULL DEFAULT '0', \`ubicacion_almacen\` varchar(100) NULL, \`precio_compra\` decimal(10,2) NULL, \`precio_venta\` decimal(10,2) NOT NULL, \`moneda\` char(3) NOT NULL DEFAULT 'MXN', \`impuesto_id\` int NULL, \`descuento\` decimal(5,2) NOT NULL DEFAULT '0.00', \`unidad_medida\` varchar(50) NULL, \`peso\` decimal(10,2) NULL, \`alto\` decimal(10,2) NULL, \`ancho\` decimal(10,2) NULL, \`largo\` decimal(10,2) NULL, \`color\` varchar(50) NULL, \`talla\` varchar(50) NULL, \`imagen_webp_url\` varchar(500) NULL, \`proveedor_id\` int NULL, \`fecha_caducidad\` date NULL, \`lote\` varchar(50) NULL, \`estado\` enum ('activo', 'inactivo', 'discontinuado') NOT NULL DEFAULT 'activo', \`fecha_creacion\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`fecha_actualizacion\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`usuario_creacion\` int NULL, UNIQUE INDEX \`IDX_34f6ca1cd897cc926bdcca1ca3\` (\`sku\`), UNIQUE INDEX \`IDX_4925f95c8d82ed0fa15e36ae42\` (\`codigo_barras\`), PRIMARY KEY (\`id_producto\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_4925f95c8d82ed0fa15e36ae42\` ON \`product\``);
        await queryRunner.query(`DROP INDEX \`IDX_34f6ca1cd897cc926bdcca1ca3\` ON \`product\``);
        await queryRunner.query(`DROP TABLE \`product\``);
    }

}
