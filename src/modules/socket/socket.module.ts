import { Module } from '@nestjs/common';
import { WorkerGateway } from './worker.gateway';
import { SocketAuthGuard } from './socket-auth.guard';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [AuthModule],
    providers: [WorkerGateway, SocketAuthGuard],
    exports: [WorkerGateway],
})
export class SocketModule { }
