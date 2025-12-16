import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCUsers1765768459152 implements MigrationInterface {
    name = ' AddcolumnCUsers1765768459152'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`username\` \`phone\` varchar(255) NULL`);
        await queryRunner.query(`CREATE TABLE \`user_verification\` (\`id\` int NOT NULL AUTO_INCREMENT, \`code\` varchar(255) NOT NULL, \`isUsed\` tinyint NOT NULL DEFAULT 0, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`expiresAt\` datetime NOT NULL, \`requestCount\` int NOT NULL DEFAULT '0', \`userId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`phone\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`phone\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`user_verification\` ADD CONSTRAINT \`FK_b98835ab0c83f27ff7c4c7de3db\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_verification\` DROP FOREIGN KEY \`FK_b98835ab0c83f27ff7c4c7de3db\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`phone\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`phone\` varchar(255) NULL`);
        await queryRunner.query(`DROP TABLE \`user_verification\``);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`phone\` \`username\` varchar(255) NULL`);
    }

}
