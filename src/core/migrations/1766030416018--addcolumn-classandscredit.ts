import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnClassandscredit1766030416018 implements MigrationInterface {
    name = ' AddcolumnClassandscredit1766030416018'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`classes\` CHANGE \`status\` \`status\` enum ('AVAILABLE', 'FULL', 'CANCELLED', 'COMPLETED') NOT NULL DEFAULT 'AVAILABLE'`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`status\` \`status\` enum ('CANCELLED', 'Confirmed', 'Scheduled', 'Pending') NOT NULL DEFAULT 'Pending'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`status\` \`status\` enum ('Confirmed', 'Scheduled', 'Pending') NOT NULL DEFAULT 'Pending'`);
        await queryRunner.query(`ALTER TABLE \`classes\` CHANGE \`status\` \`status\` enum ('AVAILABLE', 'FULL', 'CANCELLED') NOT NULL DEFAULT 'AVAILABLE'`);
    }

}
