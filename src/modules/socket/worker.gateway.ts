import { OnGatewayConnection, OnGatewayDisconnect, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { UnauthorizedException, UseGuards } from "@nestjs/common";
import { SocketAuthGuard } from "./socket-auth.guard";

@WebSocketGateway({
    namespace: '/workers',
    cors: true,
})
@UseGuards(SocketAuthGuard)
export class WorkerGateway implements OnGatewayConnection, OnGatewayDisconnect {

    @WebSocketServer()
    server: Server;

    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ) { }

    async handleConnection(client: Socket) {
        try {
            const token = client.handshake.headers?.authorization?.split(' ')[1] ||
                client.handshake.auth?.token;
                

            if (!token) {
                console.log('🔴 Connection rejected: No token provided');
                client.disconnect();
                return;
            }

            const payload = this.jwtService.verify(token, {
                secret: this.configService.get<string>('JWT_SECRET')
            });

            client.data.user = payload;
            const userId = payload.sub || payload.id;

            if (!userId) {
                console.log('🔴 Connection rejected: Invalid payload');
                client.disconnect();
                return;
            }

            await client.join(`worker:${userId}`);
            console.log(`🟢 Worker connected: ${userId}`);
        } catch (error) {
            console.log('🔴 Connection rejected: Invalid token');
            client.disconnect();
            throw new UnauthorizedException('🔴 Connection rejected: Invalid token')
        }
    }

    handleDisconnect(client: Socket) {
        const user = client.data.user;
        const userId = user?.sub || user?.id;

        if (userId) {
            console.log(`⚪ Worker disconnected: ${userId}`);
            client.leave(`worker:${userId}`);
        }
    }
}