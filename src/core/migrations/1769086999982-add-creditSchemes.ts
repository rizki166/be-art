import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCreditSchemes1769086999982 implements MigrationInterface {
    name = 'AddCreditSchemes1769086999982'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`is_active\` tinyint NOT NULL DEFAULT 0`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`activated_at\` timestamp NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`activated_at\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`is_active\``);
    }

}
