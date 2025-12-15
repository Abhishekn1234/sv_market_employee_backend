import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
       isGlobal:true,
       envFilePath:'.env'
    }),
    MongooseModule.forRoot(process.env.MONGO_DB_URI!),
    AuthModule, 
    UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
