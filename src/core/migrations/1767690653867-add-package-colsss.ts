import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPackageColsss1767690653867 implements MigrationInterface {
    name = 'AddPackageColsss1767690653867'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`va_number\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`va_number\``);
    }

}
