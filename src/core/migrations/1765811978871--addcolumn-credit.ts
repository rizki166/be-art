import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCredit1765811978871 implements MigrationInterface {
    name = ' AddcolumnCredit1765811978871'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`activity_type\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`credit_change\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`activity_time\` timestamp NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`activity_time\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`credit_change\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`activity_type\``);
    }

}
