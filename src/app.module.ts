import { ArgumentsHost, Catch, ExceptionFilter, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ClodinaryModule } from '@faizudheen/shared';
import { WorkerModule } from './modules/worker/worker.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ServicesModule } from './modules/services/services.module';
import { RedisModule } from './modules/redis/redis.module';
import { SocketModule } from './modules/socket/socket.module';
import { BookingModule } from './modules/booking/booking.module';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    ClodinaryModule,
    MongooseModule.forRoot(process.env.MONGO_DB_URI!),
    AuthModule,
    EventEmitterModule.forRoot({
      wildcard: true,
      delimiter:'.'
    }),
    UserModule,
    WorkerModule,
    CategoriesModule,
    ServicesModule,
    RedisModule,
    SocketModule,
    BookingModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
