import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeColumnBooking1768219918987 implements MigrationInterface {
    name = 'ChangeColumnBooking1768219918987'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`reschedule_count\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`last_rescheduled_at\` timestamp NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`rescheduled_by_admin\` tinyint NOT NULL DEFAULT 0`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`rescheduled_by_admin\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`last_rescheduled_at\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`reschedule_count\``);
    }

}
