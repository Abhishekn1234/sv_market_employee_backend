import { BookingDocument, BookingEntity, BookingEvents, BookingStatus, ServiceEntity, BookingService as CommonBookingService, PaginationInput, PaginationDTO, AssignWorkerEntity, AssignWorkerDocument, WorkerJobStatus, WorkerStatus, WorkerEntity, WorkerDocument } from '@faizudheen/shared';
import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { WorkerService } from '../worker/worker.service';


@Injectable()
export class BookingService {
    constructor(
        @InjectModel(BookingEntity.name)
        private readonly bookingModel: Model<BookingDocument>,
        @InjectModel(AssignWorkerEntity.name)
        private readonly assignWorkerModel: Model<AssignWorkerDocument>,
        @InjectModel(WorkerEntity.name)
        private readonly workerModel: Model<WorkerDocument>,
        private readonly workerService: WorkerService,

        private readonly eventEmitter: EventEmitter2,
        private readonly commonBookingService: CommonBookingService
    ) { }

    async updateBooking(
        bookingId: Types.ObjectId,
        workerId: Types.ObjectId,
        bookingStatus: BookingStatus
    ) {
        const booking = await this.bookingModel.findById(bookingId).populate([
            {
                path: "serviceId",
                model: ServiceEntity.name
            }
        ]);
        if (!booking) {
            throw new NotFoundException("Booking not found");
        }

        switch (bookingStatus) {
            case BookingStatus.WORKER_CANCELLED:
                this.eventEmitter.emit(BookingEvents.CANCELLED_BY_WORKER, {
                    eventName: BookingEvents.CANCELLED_BY_WORKER,
                    bookingId: bookingId,
                    actorId: workerId
                });
                break;

            case BookingStatus.WORKER_ACCEPTED:
                this.eventEmitter.emit(BookingEvents.WORKER_ACCEPTED, {
                    eventName: BookingEvents.WORKER_ACCEPTED,
                    bookingId: bookingId,
                    actorId: workerId
                });

                await this.commonBookingService.setWorkerToBooking(bookingId, [workerId]);
                await this.bookingModel.updateOne({ _id: bookingId }, {
                    $set: {
                        status: BookingStatus.WORKER_ACCEPTED
                    }
                })
                await this.workerModel.updateOne({_id:workerId},{
                    $set:{
                        status: WorkerStatus.IN_SERVICE
                    }
                });
                break;
        }
    }

    async getCurrentBookings(workerId: Types.ObjectId,pagination:PaginationInput) {
        const worker = await this.workerService.getWorker(workerId);
        if (!worker) {
            throw new NotFoundException("Worker not found");
        }

        const page = pagination.page ?? 1;
        const limit = pagination.limit ?? 10;
        const skip = (page - 1) * limit;

        const CURRENT_BOOKING_STATUSES = [
            BookingStatus.REQUESTED,
            BookingStatus.WORKER_CANCELLED,
        ];

        const [result] = await this.bookingModel.aggregate([
            {
                $geoNear: {
                    near: {
                        type: "Point",
                        coordinates: worker.location.coordinates,
                    },
                    distanceField: "distance",
                    maxDistance: (worker.serviceRadius ?? 1) * 1000,
                    spherical: true,
                },
            },

            {
                $match: {
                    status: { $in: CURRENT_BOOKING_STATUSES },
                    serviceTierId: { $in: worker.serviceTierIds },
                },
            },

            {
                $lookup: {
                    from: "services",
                    localField: "serviceId",
                    foreignField: "_id",
                    as: "service",
                },
            },
            { $unwind: "$service" },

            {
                $match: {
                    "service.category": { $in: worker.categoryIds },
                },
            },

            {
                $addFields: {
                    remainingWorkers: {
                        $subtract: [
                            "$numberOfWorkers",
                            { $ifNull: ["$actualWorkersCount", 0] },
                        ],
                    },
                },
            },
            { $match: { remainingWorkers: { $gt: 0 } } },

            {
                $lookup: {
                    from: "users",
                    localField: "userId",
                    foreignField: "_id",
                    as: "customer",
                },
            },
            { $unwind: "$customer" },

            {
                $lookup: {
                    from: "servicetiers",
                    localField: "serviceTierId",
                    foreignField: "_id",
                    as: "serviceTier",
                },
            },
            { $unwind: "$serviceTier" },

            {
                $project: {
                    _id: 1,
                    bookingType: 1,
                    status: 1,
                    pricingMode: 1,
                    currency: 1,
                    amount: 1,
                    distance: 1,
                    createdAt: 1,

                    customer: {
                        _id: 1,
                        fullName: 1,
                        phone: 1,
                        profilePictureUrl: 1,
                    },

                    service: {
                        _id: 1,
                        name: 1,
                        category: 1,
                    },

                    serviceTier: {
                        _id: 1,
                        code: 1,
                        displayName: 1,
                    },
                },
            },

            // 🔁 Sort BEFORE pagination
            { $sort: { distance: 1, createdAt: -1 } },

            // ⭐ Pagination happens here
            {
                $facet: {
                    data: [
                        { $skip: skip },
                        { $limit: limit },
                    ],
                    totalCount: [
                        { $count: "count" },
                    ],
                },
            },
        ]);

        const bookings = result?.data ?? [];
        const totalItems = result?.totalCount?.[0]?.count ?? 0;

        const totalPages = Math.ceil(totalItems/limit);

        const paginationResponse: PaginationDTO = {
            totalItems,
            totalPages,
            currentPage: page,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1
        }

        return {
            data:bookings,
            pagiation: paginationResponse
        }


    }

    async getActiveBookingForWorker(workerId: Types.ObjectId){
        return this.assignWorkerModel.aggregate([
    {
      $match: {
        workerId,
        status: { $in: [WorkerJobStatus.ASSIGNED, WorkerJobStatus.STARTED] },
      },
    },
    { $limit: 1 },

    {
      $lookup: {
        from: "bookings",
        localField: "bookingId",
        foreignField: "_id",
        as: "booking",
      },
    },
    { $unwind: "$booking" },

    {
      $lookup: {
        from: "services",
        localField: "booking.serviceId",
        foreignField: "_id",
        as: "service",
      },
    },
    { $unwind: "$service" },

    {
      $lookup: {
        from: "servicetiers",
        localField: "booking.serviceTierId",
        foreignField: "_id",
        as: "serviceTier",
      },
    },
    { $unwind: "$serviceTier" },

    {
      $lookup: {
        from: "users",
        localField: "booking.userId",
        foreignField: "_id",
        as: "customer",
      },
    },
    { $unwind: "$customer" },

    {
      $project: {
        _id: 1,
        status: 1,
        startedAt: 1,
        assignedAt: 1,

        booking: {
          _id: 1,
          status: 1,
          bookingType: 1,
          amount: 1,
          pricingMode: 1,
          location: 1,
        },

        service: {
          _id: 1,
          name: 1,
        },

        serviceTier: {
          _id: 1,
          displayName: 1,
        },

        customer: {
          _id: 1,
          fullName: 1,
          phone: 1,
        },
      },
    },
  ]);
    }

    async cancelBooking(
        bookingId: Types.ObjectId,
        workerId: Types.ObjectId
    ){
        let booking = await this.bookingModel.findById(bookingId);
        if(!booking){
            throw new NotFoundException("Booking not found");
        }

        const allowedStatus = [
            BookingStatus.WORKER_ACCEPTED,
            BookingStatus.WORKER_CANCELLED
        ];

        if(!allowedStatus.includes(booking.status)){
            throw new ForbiddenException("From this state booking can't be cancelled")
        }

        await this.bookingModel.updateOne({_id: bookingId},{
            $set:{
                status: BookingStatus.WORKER_CANCELLED,
                completedAt: new Date()
            }
        })

        await this.assignWorkerModel.deleteOne({bookingId: bookingId, workerId: workerId})

        await this.workerModel.updateOne({_id: workerId},{
            $set:{
                status: WorkerStatus.ONLINE
            }
        })
    }
}
