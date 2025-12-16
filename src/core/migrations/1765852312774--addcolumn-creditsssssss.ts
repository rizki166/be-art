import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCreditsssssss1765852312774 implements MigrationInterface {
    name = ' AddcolumnCreditsssssss1765852312774'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_6b53da234cf2e473c13ededf664\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` CHANGE \`created_at\` \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` CHANGE \`user_id\` \`user_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_6b53da234cf2e473c13ededf664\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_6b53da234cf2e473c13ededf664\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` CHANGE \`user_id\` \`user_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` CHANGE \`created_at\` \`created_at\` timestamp NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_6b53da234cf2e473c13ededf664\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
