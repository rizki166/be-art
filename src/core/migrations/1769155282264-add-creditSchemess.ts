import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCreditSchemess1769155282264 implements MigrationInterface {
    name = 'AddCreditSchemess1769155282264'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`description\``);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`description\` text NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`description\``);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`description\` varchar(100) NOT NULL`);
    }

}
