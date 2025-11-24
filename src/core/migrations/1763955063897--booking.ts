import { MigrationInterface, QueryRunner } from "typeorm";

export class  Booking1763955063897 implements MigrationInterface {
    name = ' Booking1763955063897'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`booking_classes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`user_id\` int NULL, \`class_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`transaction_id\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`transaction_id\` varchar(100) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_430556c5a0d2304bc495ae10897\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_c214333cda4a352c88e0b093455\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_c214333cda4a352c88e0b093455\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_430556c5a0d2304bc495ae10897\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP COLUMN \`transaction_id\``);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD \`transaction_id\` varchar(90) NOT NULL`);
        await queryRunner.query(`DROP TABLE \`booking_classes\``);
    }

}
