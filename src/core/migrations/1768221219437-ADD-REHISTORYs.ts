import { MigrationInterface, QueryRunner } from "typeorm";

export class ADDREHISTORYs1768221219437 implements MigrationInterface {
    name = 'ADDREHISTORYs1768221219437'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`booking_reschedule_histories\` (\`id\` int NOT NULL AUTO_INCREMENT, \`reason\` text NOT NULL, \`rescheduled_by_admin\` tinyint NOT NULL DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`booking_id\` int NULL, \`from_class_id\` int NULL, \`to_class_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`booking_reschedule_histories\` ADD CONSTRAINT \`FK_c9b339548e0b1db073e7759e331\` FOREIGN KEY (\`booking_id\`) REFERENCES \`booking_classes\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_reschedule_histories\` ADD CONSTRAINT \`FK_3a122859c7bfe8e18b814a9cce2\` FOREIGN KEY (\`from_class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_reschedule_histories\` ADD CONSTRAINT \`FK_6549b817743d651caa5841c47f1\` FOREIGN KEY (\`to_class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_reschedule_histories\` DROP FOREIGN KEY \`FK_6549b817743d651caa5841c47f1\``);
        await queryRunner.query(`ALTER TABLE \`booking_reschedule_histories\` DROP FOREIGN KEY \`FK_3a122859c7bfe8e18b814a9cce2\``);
        await queryRunner.query(`ALTER TABLE \`booking_reschedule_histories\` DROP FOREIGN KEY \`FK_c9b339548e0b1db073e7759e331\``);
        await queryRunner.query(`DROP TABLE \`booking_reschedule_histories\``);
    }

}
