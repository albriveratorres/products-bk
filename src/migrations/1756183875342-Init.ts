import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1756183875342 implements MigrationInterface {
    name = 'Init1756183875342'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`product\` ADD \`isActive\` tinyint NOT NULL DEFAULT 1`);
        await queryRunner.query(`ALTER TABLE \`product\` ADD \`deleted_at\` datetime(6) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`product\` DROP COLUMN \`deleted_at\``);
        await queryRunner.query(`ALTER TABLE \`product\` DROP COLUMN \`isActive\``);
    }

}
