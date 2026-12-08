import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Prisma, PrismaClient } from "../../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";


@Injectable() 
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    // The adapter must be built and passed before anything else can run — `super()` has to
    // be the first statement in a subclass constructor, so the adapter is constructed inline here.
    constructor() {
        super({
            adapter: new PrismaPg({connectionString: process.env.DATABASE_URL})
        });
    }
    
    // onModuleInit and onModuleDestroy go here
    async onModuleInit() {
        await this.$connect();
    }

    async onModuleDestroy() {
        await this.$disconnect();
    }
}