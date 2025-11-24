import { MigrationInterface, QueryRunner } from "typeorm";

export class  Fixpayment1763630031899 implements MigrationInterface {
    name = ' Fixpayment1763630031899'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`time_ago\` timestamp NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`time_ago\``);
    }

}
