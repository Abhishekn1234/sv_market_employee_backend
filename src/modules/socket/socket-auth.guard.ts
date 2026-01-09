import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class SocketAuthGuard implements CanActivate {

    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const client = context.switchToWs().getClient();
        const token = client.handshake.headers?.authorization?.split(' ')[1] ||
            client.handshake.auth?.token;

        if (!token) {
            throw new UnauthorizedException('Missing socket token');
        }

        try {
            const payload = this.jwtService.verify(token, {
                secret: this.configService.get<string>('JWT_SECRET')
            });

            client.data.user = payload;
            return true;
        } catch (error) {
            throw new UnauthorizedException('Invalid socket token');
        }
    }
}