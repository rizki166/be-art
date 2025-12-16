import { MigrationInterface, QueryRunner } from "typeorm";

export class  DbDev1765875673363 implements MigrationInterface {
    name = ' DbDev1765875673363'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`payments\` (\`id\` int NOT NULL AUTO_INCREMENT, \`transaction_id\` varchar(100) NOT NULL, \`user_id\` int NOT NULL, \`package_id\` int NOT NULL, \`amount\` int NOT NULL DEFAULT '0', \`payment_method\` varchar(50) NOT NULL, \`name_in_card\` varchar(255) NULL, \`card_number\` varchar(255) NULL, \`card_expired\` varchar(255) NULL, \`cvv_cvc\` varchar(255) NULL, \`email\` varchar(255) NULL, \`phone_number\` varchar(255) NULL, \`status\` varchar(255) NOT NULL DEFAULT 'pending', \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`packages\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(100) NOT NULL, \`validity\` int NOT NULL, \`total_sold\` int NOT NULL DEFAULT '0', \`revenue\` int NOT NULL DEFAULT '0', \`credit\` int NOT NULL DEFAULT '0', \`discount\` int NOT NULL DEFAULT '0', \`price\` int NOT NULL DEFAULT '0', \`active_package_member\` int NOT NULL DEFAULT '0', \`expired_package_member\` int NOT NULL DEFAULT '0', \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`credits\` (\`id\` int NOT NULL AUTO_INCREMENT, \`total_credit\` int NOT NULL DEFAULT '0', \`remaining_credit\` int NOT NULL DEFAULT '0', \`time_ago\` timestamp NULL, \`expired_at\` timestamp NULL, \`user_id\` int NOT NULL, \`package_id\` int NULL, \`payment_id\` int NULL, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`activity_type\` varchar(255) NULL, \`credit_change\` int NULL, \`activity_time\` timestamp NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`classes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name_class\` varchar(100) NOT NULL, \`type_class\` varchar(100) NOT NULL, \`instructor\` varchar(50) NOT NULL, \`duration\` varchar(50) NOT NULL, \`capacity\` varchar(50) NOT NULL, \`credit_required\` varchar(50) NOT NULL, \`date\` timestamp NOT NULL, \`status\` varchar(50) NOT NULL, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`booking_classes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`status\` varchar(50) NOT NULL DEFAULT 'Pending', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`user_id\` int NULL, \`class_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users\` (\`id\` int NOT NULL AUTO_INCREMENT, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deleted_at\` timestamp(6) NULL, \`name\` varchar(255) NULL, \`email\` varchar(255) NULL, \`password\` varchar(255) NOT NULL, \`role\` enum ('admin', 'user') NOT NULL DEFAULT 'user', \`image\` varchar(255) NULL, \`phone\` varchar(255) NULL, \`last_activity\` datetime NULL, \`is_active\` tinyint NOT NULL DEFAULT 1, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`instructure\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(100) NULL, \`image\` varchar(255) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_verification\` (\`id\` int NOT NULL AUTO_INCREMENT, \`code\` varchar(255) NOT NULL, \`isUsed\` tinyint NOT NULL DEFAULT 0, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`expiresAt\` datetime NOT NULL, \`requestCount\` int NOT NULL DEFAULT '0', \`userId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`credit_activities\` (\`id\` int NOT NULL AUTO_INCREMENT, \`activity_type\` varchar(255) NOT NULL, \`credit_change\` int NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`credit_id\` int NULL, \`package_id\` int NULL, \`payment_id\` int NULL, \`booking_class_id\` int NULL, \`user_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD CONSTRAINT \`FK_427785468fb7d2733f59e7d7d39\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD CONSTRAINT \`FK_2d5b0d1d593ced169c1ac99d635\` FOREIGN KEY (\`package_id\`) REFERENCES \`packages\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_47411fd61355a96b8e4d7aabb56\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_9c851614a395442d05c3aa6d7b2\` FOREIGN KEY (\`package_id\`) REFERENCES \`packages\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credits\` ADD CONSTRAINT \`FK_22eea3c7b6443491d13030362c5\` FOREIGN KEY (\`payment_id\`) REFERENCES \`payments\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_430556c5a0d2304bc495ae10897\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` ADD CONSTRAINT \`FK_c214333cda4a352c88e0b093455\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user_verification\` ADD CONSTRAINT \`FK_b98835ab0c83f27ff7c4c7de3db\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_f0e94a173cea29f537108a68688\` FOREIGN KEY (\`credit_id\`) REFERENCES \`credits\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_d0543512b56ecbb779dda13b51a\` FOREIGN KEY (\`package_id\`) REFERENCES \`packages\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_badcbc7198f6757a5eab9d409a2\` FOREIGN KEY (\`payment_id\`) REFERENCES \`payments\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_1c87595856ad5f618806dda11d9\` FOREIGN KEY (\`booking_class_id\`) REFERENCES \`booking_classes\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_6b53da234cf2e473c13ededf664\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_6b53da234cf2e473c13ededf664\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_1c87595856ad5f618806dda11d9\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_badcbc7198f6757a5eab9d409a2\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_d0543512b56ecbb779dda13b51a\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_f0e94a173cea29f537108a68688\``);
        await queryRunner.query(`ALTER TABLE \`user_verification\` DROP FOREIGN KEY \`FK_b98835ab0c83f27ff7c4c7de3db\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_c214333cda4a352c88e0b093455\``);
        await queryRunner.query(`ALTER TABLE \`booking_classes\` DROP FOREIGN KEY \`FK_430556c5a0d2304bc495ae10897\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_22eea3c7b6443491d13030362c5\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_9c851614a395442d05c3aa6d7b2\``);
        await queryRunner.query(`ALTER TABLE \`credits\` DROP FOREIGN KEY \`FK_47411fd61355a96b8e4d7aabb56\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP FOREIGN KEY \`FK_2d5b0d1d593ced169c1ac99d635\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP FOREIGN KEY \`FK_427785468fb7d2733f59e7d7d39\``);
        await queryRunner.query(`DROP TABLE \`credit_activities\``);
        await queryRunner.query(`DROP TABLE \`user_verification\``);
        await queryRunner.query(`DROP TABLE \`instructure\``);
        await queryRunner.query(`DROP TABLE \`users\``);
        await queryRunner.query(`DROP TABLE \`booking_classes\``);
        await queryRunner.query(`DROP TABLE \`classes\``);
        await queryRunner.query(`DROP TABLE \`credits\``);
        await queryRunner.query(`DROP TABLE \`packages\``);
        await queryRunner.query(`DROP TABLE \`payments\``);
    }

}
