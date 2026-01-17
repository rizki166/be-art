import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCltypes1768461123425 implements MigrationInterface {
    name = 'AddCltypes1768461123425'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` CHANGE \`typeClass\` \`typePackage\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`typePackage\``);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`typePackage\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`packages\` DROP COLUMN \`typePackage\``);
        await queryRunner.query(`ALTER TABLE \`packages\` ADD \`typePackage\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`packages\` CHANGE \`typePackage\` \`typeClass\` varchar(255) NULL`);
    }

}
