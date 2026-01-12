import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPackageCols1767507771122 implements MigrationInterface {
    name = 'AddPackageCols1767507771122'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`discount_type\` enum ('PERCENT', 'NOMINAL') NULL`);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`final_price\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`status\` enum ('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`final_price\``);
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`discount_type\``);
    }

}
