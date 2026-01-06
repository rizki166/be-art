import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPackageColss1767616578612 implements MigrationInterface {
    name = 'AddPackageColss1767616578612'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`expired_credit\` int NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`expired_credit\``);
    }

}
