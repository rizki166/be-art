import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCreditsssss1765813729803 implements MigrationInterface {
    name = ' AddcolumnCreditsssss1765813729803'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`credit_activities\` (\`id\` int NOT NULL AUTO_INCREMENT, \`activity_type\` varchar(255) NOT NULL, \`credit_change\` int NOT NULL, \`created_at\` timestamp NOT NULL, \`user_id\` int NOT NULL, \`credit_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_f0e94a173cea29f537108a68688\` FOREIGN KEY (\`credit_id\`) REFERENCES \`credits\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_6b53da234cf2e473c13ededf664\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_6b53da234cf2e473c13ededf664\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_f0e94a173cea29f537108a68688\``);
        await queryRunner.query(`DROP TABLE \`credit_activities\``);
    }

}
