import { MigrationInterface, QueryRunner } from "typeorm";

export class  Fixcredits1763626207402 implements MigrationInterface {
    name = ' Fixcredits1763626207402'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`credit\``);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`payment_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_47411fd61355a96b8e4d7aabb56\``);
        await queryRunner.query(`ALTER TABLE \`credits\` CHANGE \`user_id\` \`user_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`created_at\``);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_47411fd61355a96b8e4d7aabb56\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_22eea3c7b6443491d13030362c5\` FOREIGN KEY (\`payment_id\`) REFERENCES \`payments\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_22eea3c7b6443491d13030362c5\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_47411fd61355a96b8e4d7aabb56\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`created_at\``);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`credits\` CHANGE \`user_id\` \`user_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_47411fd61355a96b8e4d7aabb56\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP COLUMN \`payment_id\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`credit\` int NOT NULL DEFAULT '0'`);
    }

}
