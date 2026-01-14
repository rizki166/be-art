import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCreateByAdmin1768369259154 implements MigrationInterface {
    name = 'AddCreateByAdmin1768369259154'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`created_by_admin\` int NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`created_by_admin\``);
    }

}
