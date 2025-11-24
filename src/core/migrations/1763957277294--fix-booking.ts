import { MigrationInterface, QueryRunner } from "typeorm";

export class  FixBooking1763957277294 implements MigrationInterface {
    name = ' FixBooking1763957277294'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`booking_class\` (\`id\` int NOT NULL AUTO_INCREMENT, \`created_at\` datetime NOT NULL, \`updated_at\` datetime NOT NULL, \`user_id\` int NULL, \`class_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`booking_class\` ADD CONSTRAINT \`FK_59199f67ccc6884902a63338f5a\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_class\` ADD CONSTRAINT \`FK_aad289b71a17d9931524edd7098\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_class\` DROP FOREIGN KEY \`FK_aad289b71a17d9931524edd7098\``);
        await queryRunner.query(`ALTER TABLE \`booking_class\` DROP FOREIGN KEY \`FK_59199f67ccc6884902a63338f5a\``);
        await queryRunner.query(`DROP TABLE \`booking_class\``);
    }

}
