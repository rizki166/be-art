import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSignature1768227357816 implements MigrationInterface {
    name = 'AddSignature1768227357816'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`signature\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`signature\``);
    }

}
