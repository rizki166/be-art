import { MigrationInterface, QueryRunner } from "typeorm";

export class  Fixpaymenttt1763630673216 implements MigrationInterface {
    name = ' Fixpaymenttt1763630673216'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`transaction_id\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`transaction_id\` varchar(90) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`transaction_id\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`transaction_id\` varchar(100) NOT NULL`);
    }

}
