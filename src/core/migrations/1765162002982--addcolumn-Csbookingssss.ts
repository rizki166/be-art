import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCsbookingssss1765162002982 implements MigrationInterface {
    name = ' AddcolumnCsbookingssss1765162002982'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`status_booking\` \`status\` enum ('Pending', 'Confirmed', 'Scheduled') NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` varchar(50) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` enum ('Pending', 'Confirmed', 'Scheduled') NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`status\` \`status_booking\` enum ('Pending', 'Confirmed', 'Scheduled') NOT NULL`);
    }

}
