import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnClassandcredit1765958997250 implements MigrationInterface {
    name = ' AddcolumnClassandcredit1765958997250'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_430556c5a0d2304bc495ae10897\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_c214333cda4a352c88e0b093455\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`remaining_capacity\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`credit_used\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`is_active\` tinyint NOT NULL DEFAULT 1`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`notes\` text NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`duration\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`duration\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`capacity\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`capacity\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`credit_required\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`credit_required\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`status\` enum ('AVAILABLE', 'FULL', 'CANCELLED') NOT NULL DEFAULT 'AVAILABLE'`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`created_at\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` enum ('Confirmed', 'Scheduled', 'Pending') NOT NULL DEFAULT 'Pending'`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`IDX_4d107089689b12e167fc2001aa\` ON \`booking_classes\` (\`user_id\`, \`class_id\`)`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_430556c5a0d2304bc495ae10897\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_c214333cda4a352c88e0b093455\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_c214333cda4a352c88e0b093455\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_430556c5a0d2304bc495ae10897\``);
        await queryRunner.query(`DROP INDEX \`IDX_4d107089689b12e167fc2001aa\` ON \`booking_classes\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD \`status\` varchar(50) NOT NULL DEFAULT 'Pending'`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`created_at\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`status\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`status\` varchar(50) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`credit_required\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`credit_required\` varchar(50) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`capacity\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`capacity\` varchar(50) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`duration\``);
        await queryRunner.query(`ALTER TABLE \`classes\` ADD \`duration\` varchar(50) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`notes\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`is_active\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP COLUMN \`credit_used\``);
        await queryRunner.query(`ALTER TABLE \`classes\` DROP COLUMN \`remaining_capacity\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_c214333cda4a352c88e0b093455\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_430556c5a0d2304bc495ae10897\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
