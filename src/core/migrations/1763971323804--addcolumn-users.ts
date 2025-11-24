import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnUsers1763971323804 implements MigrationInterface {
    name = ' AddcolumnUsers1763971323804'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_430556c5a0d2304bc495ae10897\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_c214333cda4a352c88e0b093455\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`total_credit\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`created_at\` \`created_at\` datetime NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_430556c5a0d2304bc495ae10897\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_c214333cda4a352c88e0b093455\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_c214333cda4a352c88e0b093455\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_430556c5a0d2304bc495ae10897\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` CHANGE \`created_at\` \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`total_credit\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_c214333cda4a352c88e0b093455\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_430556c5a0d2304bc495ae10897\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
