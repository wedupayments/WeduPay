import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const DEMO_PASSWORD = 'password123';

async function seedStudents() {
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

    for (let i = 1; i <= 3; i++) {
        // upsert, not create: re-running this script after accounts already exist
        // should be a no-op, not a unique-constraint crash on email/studentId.
        await prisma.user.upsert({
            where: { email: `student${i}@wedupay.demo` },
            update: {},
            create: {
                email: `student${i}@wedupay.demo`,
                passwordHash,
                role: 'STUDENT',
                studentProfile: {
                    create: {
                        studentId: `DEMO-STU-${i}`,
                        name: `Demo Student ${i}`,
                        program: 'BIS',
                        node: 'Harare',
                        status: 'active',
                        balanceDue: 150.0,
                    },
                },
            },
        });
    }
}

async function seedMerchants() {
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

    for (let i = 1; i <= 3; i++) {
        await prisma.user.upsert({
            where: { email: `merchant${i}@wedupay.demo` },
            update: {},
            create: {
                email: `merchant${i}@wedupay.demo`,
                passwordHash,
                role: 'MERCHANT',
                merchantProfile: {
                    create: {
                        merchantId: `DEMO-MERCH-${i}`,
                        name: `Demo Merchant ${i}`,
                        node: 'Harare',
                    },
                },
            },
        });
    }
}

async function main() {
    await seedStudents();
    await seedMerchants();
    console.log('Seeded 3 student + 3 merchant demo accounts (password: password123 for all).');
}

main()
    .catch((err) => {
        console.error(err);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());