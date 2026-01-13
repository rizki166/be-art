import { MigrationInterface, QueryRunner } from "typeorm";

export class ADDREHISTORY1768220433718 implements MigrationInterface {
    name = 'ADDREHISTORY1768220433718'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`notes\` \`reschedule_reason\` text NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`reschedule_reason\` \`notes\` text NULL`);
    }

}
