// import dotenv from 'dotenv';
// // dotenv.config({ path: '../../.env' });
// dotenv.config();

console.log('DB URL =', process.env.DATABASE_URL);

import { PrismaClient } from '@/lib/generated/prisma/client';
import sampleData from './sample-data';

const prisma = new PrismaClient();

async function main() {
    await prisma.product.deleteMany();
    await prisma.product.createMany({ data: sampleData.products });

    console.log('Database seeded successfully');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding data:', e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });