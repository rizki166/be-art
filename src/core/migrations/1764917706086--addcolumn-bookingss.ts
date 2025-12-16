import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnBookingss1764917706086 implements MigrationInterface {
    name = ' AddcolumnBookingss1764917706086'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`booking_class_entity\` (\`id\` int NOT NULL AUTO_INCREMENT, \`created_at\` datetime NOT NULL, \`status\` enum ('Pending', 'Confirmed', 'Scheduled') NOT NULL DEFAULT 'Pending', \`user_id\` int NULL, \`class_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`booking_class_entity\` ADD CONSTRAINT \`FK_9879f9cb27da02521ed05bfa2b2\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_class_entity\` ADD CONSTRAINT \`FK_cbbb65f4d261c58187668516a36\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_class_entity\` DROP FOREIGN KEY \`FK_cbbb65f4d261c58187668516a36\``);
        await queryRunner.query(`ALTER TABLE \`booking_class_entity\` DROP FOREIGN KEY \`FK_9879f9cb27da02521ed05bfa2b2\``);
        await queryRunner.query(`DROP TABLE \`booking_class_entity\``);
    }

}
