import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCreditScheme1769068934281 implements MigrationInterface {
    name = 'AddCreditScheme1769068934281'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`creditScheme\` enum ('FIXED', 'UNLIMITED') NOT NULL DEFAULT 'FIXED'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`creditScheme\``);
    }

}
