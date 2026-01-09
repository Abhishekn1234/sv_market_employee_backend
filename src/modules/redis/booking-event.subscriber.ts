import { Inject, OnModuleInit } from "@nestjs/common";
import Redis from "ioredis";
import { WorkerGateway } from "../socket/worker.gateway";
import { BookingEvents } from "@faizudheen/shared";
import { channel } from "diagnostics_channel";

export class BookingEventSubscriber implements OnModuleInit {
    constructor(
        @Inject('REDIS_PUBSUB')
        private readonly redis: Redis,
        private readonly workerGateway: WorkerGateway
    ){}

    async onModuleInit() {
        await this.redis.subscribe(BookingEvents.CREATED);

        console.log('🟢 Booking event subscriber initialized');

        this.redis.on('message', async (channel, message) => {
            if(channel !== BookingEvents.CREATED) return;

            const event = JSON.parse(message);
            await this.handleBookingCreated(event);
        })
    }

    async handleBookingCreated(event: {
        bookingId: string;
        workerIds: string[];
    }) {
        for(const workerId of event.workerIds){
            this.workerGateway.server
            .to(`worker:${workerId}`)
            .emit(BookingEvents.CREATED,{
                bookingId: event.bookingId
            })
        }
    }
}