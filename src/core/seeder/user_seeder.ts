import { DataSource } from 'typeorm';
import { UserEntity } from '../../feature/auth/domain/model/entities/user_entity';
import { EncryptExt } from '../../shared/utils/extension/encrypt_ext';
import { UserRole } from '../../feature/auth/domain/model/enum/user_role';

export class UserSeeder {
  public static async run(dataSource: DataSource): Promise<void> {
    const repo = dataSource.getRepository(UserEntity);
    const username =
      process.env.ENV == 'production' ? 'admin@lugu.id' : 'dev.admin@lugu.id';
    const password = '@Coba123';
    const user = await repo.findOneBy({
      username: username,
    });
    if (!user) {
      await repo.save({
        name: 'Admin',
        username: username,
        password: await EncryptExt.hashPassword(password),
        role: UserRole.ADMIN,
        is_active: true,
      });
    }

    console.log('✅ User Seeder Executed!');
  }
}
