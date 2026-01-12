import { MigrationInterface, QueryRunner } from "typeorm";

export class  Invoice1767078904598 implements MigrationInterface {
    name = ' Invoice1767078904598'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`invoices\` (\`id\` int NOT NULL AUTO_INCREMENT, \`invoiceNumber\` varchar(100) NOT NULL, \`paymentID\` int NOT NULL, \`currency\` varchar(50) NOT NULL, \`subTotal\` int NOT NULL, \`discount\` int NOT NULL DEFAULT '0', \`total\` int NOT NULL, \`status\` varchar(50) NOT NULL, \`productName\` varchar(150) NOT NULL, \`nameUser\` varchar(150) NOT NULL, \`emailUser\` varchar(150) NOT NULL, \`phoneNumberUser\` varchar(150) NOT NULL, \`quantityProduct\` int NOT NULL, \`unitPriceProduct\` int NOT NULL, \`totalPriceProduct\` int NOT NULL, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`payment_id\` int NULL, UNIQUE INDEX \`IDX_bf8e0f9dd4558ef209ec111782\` (\`invoiceNumber\`), UNIQUE INDEX \`REL_02781c49b25ceb502571f0315f\` (\`payment_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`invoices\` ADD CONSTRAINT \`FK_02781c49b25ceb502571f0315f6\` FOREIGN KEY (\`payment_id\`) REFERENCES \`payments\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`invoices\` DROP FOREIGN KEY \`FK_02781c49b25ceb502571f0315f6\``);
        await queryRunner.query(`DROP INDEX \`REL_02781c49b25ceb502571f0315f\` ON \`invoices\``);
        await queryRunner.query(`DROP INDEX \`IDX_bf8e0f9dd4558ef209ec111782\` ON \`invoices\``);
        await queryRunner.query(`DROP TABLE \`invoices\``);
    }

}
