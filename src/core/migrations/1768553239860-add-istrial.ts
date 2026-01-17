import { MigrationInterface, QueryRunner } from "typeorm";

export class AddIstrial1768553239860 implements MigrationInterface {
    name = 'AddIstrial1768553239860'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`is_trial\` tinyint NOT NULL DEFAULT 0`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`is_trial\``);
    }

}
