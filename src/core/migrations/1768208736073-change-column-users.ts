import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeColumnUsers1768208736073 implements MigrationInterface {
    name = 'ChangeColumnUsers1768208736073'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`is_active\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`is_active\` enum ('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'INACTIVE'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`is_active\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`is_active\` tinyint NOT NULL DEFAULT '1'`);
    }

}
