import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCltypesssss1768552050712 implements MigrationInterface {
    name = 'AddCltypesssss1768552050712'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`type_class\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`type_class\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`type_class\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`type_class\` varchar(100) NOT NULL`);
    }

}
