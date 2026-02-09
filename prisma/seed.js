import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.comida.createMany({
        data: [
            { name: 'salsicha', description: 'molho vermelho', price: 11.55, category: 'prato principal' },
            { name: 'carne', description: 'molho madeira', price: 50.00, category: 'prato principal' },
            { name: 'strogonoff', description: 'carne de frango', price: 30.00, category: 'prato principal' },
            { name: 'carne moída', description: 'molho vermelho', price: 10.00, category: 'prato principal' },
            { name: 'picadinho de frango', description: 'molho branco', price: 15.00, category: 'prato principal' },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
