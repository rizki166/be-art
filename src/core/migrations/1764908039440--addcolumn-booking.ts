import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnBooking1764908039440 implements MigrationInterface {
    name = ' AddcolumnBooking1764908039440'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`total_credit\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`created_at\` \`created_at\` datetime(0) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`total_credit\` int NOT NULL DEFAULT '0'`);
    }

}
