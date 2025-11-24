import { MigrationInterface, QueryRunner } from "typeorm";

export class Timetables1763522120611 implements MigrationInterface {
    name = 'Timetables1763522120611'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`classes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name_class\` varchar(100) NOT NULL, \`type_class\` varchar(100) NOT NULL, \`instructor\` varchar(50) NOT NULL, \`duration\` varchar(50) NOT NULL, \`capacity\` varchar(50) NOT NULL, \`credit_required\` varchar(50) NOT NULL, \`date\` timestamp NOT NULL, \`status\` varchar(50) NOT NULL, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`classes\``);
    }

}
