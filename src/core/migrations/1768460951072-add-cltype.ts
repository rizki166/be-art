import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCltype1768460951072 implements MigrationInterface {
    name = 'AddCltype1768460951072'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`description\` varchar(100) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`typeClass\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`typeClass\``);
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`description\``);
    }

}
