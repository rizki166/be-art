import { MigrationInterface, QueryRunner } from "typeorm";

export class AddClass1768375222943 implements MigrationInterface {
    name = 'AddClass1768375222943'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`class\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nameClass\` varchar(100) NULL, \`typeClass\` varchar(255) NULL, \`class_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`package_class\` (\`packagesId\` int NOT NULL, \`classId\` int NOT NULL, INDEX \`IDX_42407b923644d72b5406537caf\` (\`packagesId\`), INDEX \`IDX_2f5cf491569a3b7f4fbdadd837\` (\`classId\`), PRIMARY KEY (\`packagesId\`, \`classId\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`class\` ADD CONSTRAINT \`FK_4265c685fe8a9043bd8d400ad58\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`package_class\` ADD CONSTRAINT \`FK_42407b923644d72b5406537caf1\` FOREIGN KEY (\`packagesId\`) REFERENCES \`packages\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`package_class\` ADD CONSTRAINT \`FK_2f5cf491569a3b7f4fbdadd837b\` FOREIGN KEY (\`classId\`) REFERENCES \`class\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`package_class\` DROP FOREIGN KEY \`FK_2f5cf491569a3b7f4fbdadd837b\``);
        await queryRunner.query(`ALTER TABLE \`package_class\` DROP FOREIGN KEY \`FK_42407b923644d72b5406537caf1\``);
        await queryRunner.query(`ALTER TABLE \`class\` DROP FOREIGN KEY \`FK_4265c685fe8a9043bd8d400ad58\``);
        await queryRunner.query(`DROP INDEX \`IDX_2f5cf491569a3b7f4fbdadd837\` ON \`package_class\``);
        await queryRunner.query(`DROP INDEX \`IDX_42407b923644d72b5406537caf\` ON \`package_class\``);
        await queryRunner.query(`DROP TABLE \`package_class\``);
        await queryRunner.query(`DROP TABLE \`class\``);
    }

}
