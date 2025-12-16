import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnBookings1764916703044 implements MigrationInterface {
    name = ' AddcolumnBookings1764916703044'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` varchar(100) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` varchar(255) NULL DEFAULT 'Pending'`);
    }

}
