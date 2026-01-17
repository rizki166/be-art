import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCltypess1768475696780 implements MigrationInterface {
    name = 'AddCltypess1768475696780'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`instructor_level\` enum ('JUNIOR', 'SENIOR') NOT NULL DEFAULT 'JUNIOR'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`instructor_level\``);
    }

}
