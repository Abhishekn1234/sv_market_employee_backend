import { IoAdapter } from "@nestjs/platform-socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import { createClient } from "redis";

export class RedisIOAdapter extends IoAdapter{
    private adapterConstructor:ReturnType<typeof createAdapter>;

    async connectToRedis(){
        const pubClient = createClient({
            url: process.env.REDIS_URL
        });

        const subClient = pubClient.duplicate();

        await pubClient.connect();
        await subClient.connect();

        this.adapterConstructor = createAdapter(pubClient, subClient);
    }

    createIOServer(port: number, options?: any){
        const server = super.createIOServer(port, options);
        server.adapter(this.adapterConstructor);
        return server;
    }
}