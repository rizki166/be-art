import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCltypessss1768477991164 implements MigrationInterface {
    name = 'AddCltypessss1768477991164'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`instructorLevel\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`class\` ADD \`instructorLevel\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`class\` DROP COLUMN \`instructorLevel\``);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`instructorLevel\``);
    }

}
