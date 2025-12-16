import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCreditssssssssss1765854821058 implements MigrationInterface {
    name = ' AddcolumnCreditssssssssss1765854821058'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD \`package_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD \`payment_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD \`booking_class_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_d0543512b56ecbb779dda13b51a\` FOREIGN KEY (\`package_id\`) REFERENCES \`packages\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_badcbc7198f6757a5eab9d409a2\` FOREIGN KEY (\`payment_id\`) REFERENCES \`payments\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` ADD CONSTRAINT \`FK_1c87595856ad5f618806dda11d9\` FOREIGN KEY (\`booking_class_id\`) REFERENCES \`booking_classes\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_1c87595856ad5f618806dda11d9\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_badcbc7198f6757a5eab9d409a2\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP FOREIGN KEY \`FK_d0543512b56ecbb779dda13b51a\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP COLUMN \`booking_class_id\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP COLUMN \`payment_id\``);
        await queryRunner.query(`ALTER TABLE \`credit_activities\` DROP COLUMN \`package_id\``);
    }

}
