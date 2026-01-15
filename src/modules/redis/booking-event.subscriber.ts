import { Inject, OnModuleInit } from "@nestjs/common";
import Redis from "ioredis";
import { WorkerGateway } from "../socket/worker.gateway";
import { BookingEvents } from "@faizudheen/shared";


export class BookingEventSubscriber implements OnModuleInit {
    constructor(
        @Inject('REDIS_PUBSUB')
        private readonly redis: Redis,
        private readonly workerGateway: WorkerGateway
    ){}

    async onModuleInit() {
        await this.redis.subscribe(BookingEvents.CREATED).then(()=>{
            console.log('🟢 Booking event subscriber initialized');
        })

        this.redis.on('message', async (channel, message) => {
            console.log(channel)
            if(channel !== BookingEvents.CREATED) return;

            console.log(message)
            const event = JSON.parse(message);
            await this.handleBookingCreated(event);
        })
    }

    async handleBookingCreated(event: {
        booking: Record<string,any>;
        workerIds: string[];
    }) {
        for(const workerId of event.workerIds){
            console.log(event.booking)
            this.workerGateway.server
            .to(`worker:${workerId}`)
            .emit(BookingEvents.CREATED,{
                booking: event.booking
            })
        }
    }
}