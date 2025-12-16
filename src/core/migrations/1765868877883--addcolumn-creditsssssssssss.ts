import { MigrationInterface, QueryRunner } from "typeorm";

export class  AddcolumnCreditsssssssssss1765868877883 implements MigrationInterface {
    name = ' AddcolumnCreditsssssssssss1765868877883'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`instructure\` CHANGE \`name\` \`name\` varchar(100) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`instructure\` CHANGE \`name\` \`name\` varchar(100) NOT NULL`);
    }

}
