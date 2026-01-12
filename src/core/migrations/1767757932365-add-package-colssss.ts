import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPackageColssss1767757932365 implements MigrationInterface {
    name = 'AddPackageColssss1767757932365'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`card_expired\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`card_number\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`cvv_cvc\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`qr_string\` text NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`payment_url\` text NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`invoice_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` CHANGE \`transaction_id\` \`transaction_id\` varchar(100) NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` CHANGE \`amount\` \`amount\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`created_at\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`created_at\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`payments\` CHANGE \`amount\` \`amount\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`payments\` CHANGE \`transaction_id\` \`transaction_id\` varchar(100) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`invoice_id\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`payment_url\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`qr_string\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`cvv_cvc\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`card_number\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`card_expired\` varchar(255) NULL`);
    }

}
