import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCltypesss1768476938451 implements MigrationInterface {
    name = 'AddCltypesss1768476938451'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` CHANGE \`instructor_level\` \`instructorLevel\` enum ('JUNIOR', 'SENIOR') NOT NULL DEFAULT 'JUNIOR'`);
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`instructorLevel\``);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`instructorLevel\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`instructorLevel\``);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`instructorLevel\` enum ('JUNIOR', 'SENIOR') NOT NULL DEFAULT 'JUNIOR'`);
        await queryRunner.query(`ALTER TABLE \`packages\` CHANGE \`instructorLevel\` \`instructor_level\` enum ('JUNIOR', 'SENIOR') NOT NULL DEFAULT 'JUNIOR'`);
    }

}
