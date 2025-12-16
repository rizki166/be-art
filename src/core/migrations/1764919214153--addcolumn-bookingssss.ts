import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnBookingssss1764919214153 implements MigrationInterface {
    name = ' AddcolumnBookingssss1764919214153'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`status\` \`status_booking\` enum ('Pending', 'Confirmed', 'Scheduled') NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`status_booking\` \`status\` enum ('Pending', 'Confirmed', 'Scheduled') NOT NULL`);
    }

}
