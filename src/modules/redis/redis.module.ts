import { Global, Module } from '@nestjs/common';
import Redis from 'ioredis';
import { BookingEventSubscriber } from './booking-event.subscriber';
import { SocketModule } from '../socket/socket.module';

export const REDIS_PUBSUB = 'REDIS_PUBSUB';

@Global()
@Module({
    imports:[SocketModule],
    providers:[
        {
            provide: REDIS_PUBSUB,
            useFactory: ()=> {
                if(!process.env.REDIS_URL) {
                    throw new Error('Provide Redis URL')
                }
                return new Redis(process.env.REDIS_URL)
            }
        },
        BookingEventSubscriber
    ],
    exports: [REDIS_PUBSUB,BookingEventSubscriber]
})
export class RedisModule {}
