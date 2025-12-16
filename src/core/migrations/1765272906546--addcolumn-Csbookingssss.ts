import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCsbookingssss1765272906546 implements MigrationInterface {
    name = ' AddcolumnCsbookingssss1765272906546'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`image\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`last_activity\` datetime NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` varchar(50) NOT NULL DEFAULT 'Pending'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` enum ('Pending', 'Confirmed', 'Cancelled') NOT NULL DEFAULT 'Pending'`);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`last_activity\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`image\``);
    }

}
