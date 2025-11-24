import { MigrationInterface, QueryRunner } from "typeorm";

export class Credits1763622723095 implements MigrationInterface {
    name = 'Credits1763622723095'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`credits\` (\`id\` int NOT NULL AUTO_INCREMENT, \`total_credit\` int NOT NULL DEFAULT '0', \`remaining_credit\` int NOT NULL DEFAULT '0', \`expired_at\` timestamp NULL, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`user_id\` int NULL, \`package_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`credit\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_47411fd61355a96b8e4d7aabb56\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_9c851614a395442d05c3aa6d7b2\` FOREIGN KEY (\`package_id\`) REFERENCES \`packages\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_9c851614a395442d05c3aa6d7b2\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_47411fd61355a96b8e4d7aabb56\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`credit\``);
        await queryRunner.query(`DROP TABLE \`credits\``);
    }

}
