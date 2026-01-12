import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from '../../../../shared/constant/variable'; // Ensure this is defined correctly
import { AuthService } from '../../application/auth_service';
import { AuthController } from '../controller/auth_controller';
import { UserModule } from './user_module'; // Ensure UserModule is imported here

@Module({
  imports: [
    UserModule, // Ensure UserModule is imported here
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret, // Ensure this secret is properly set
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
  exports: [AuthService], // Export AuthService if you want to use it in other modules
})
export class AuthModule {}
