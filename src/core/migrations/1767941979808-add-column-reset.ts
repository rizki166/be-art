import { MigrationInterface, QueryRunner } from "typeorm";

export class AddColumnReset1767941979808 implements MigrationInterface {
    name = 'AddColumnReset1767941979808'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`reset_password_token\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`reset_password_expired_at\` timestamp NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`reset_password_expired_at\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`reset_password_token\``);
    }

}
