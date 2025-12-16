import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnBookingsss1764918357766 implements MigrationInterface {
    name = ' AddcolumnBookingsss1764918357766'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` enum ('Pending', 'Confirmed', 'Scheduled') NOT NULL DEFAULT 'Pending'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` varchar(100) NOT NULL`);
    }

}
