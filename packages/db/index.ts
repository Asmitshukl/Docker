
import 'dotenv/config';

import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';  

const connectionString = "postgresql://postgres:mysecretpassword@localhost:5433/postgres"

const datasource={
    url: process.env.DATABASE_URL
  }

console.log( `${process.env.DATABASE_URL}` + " as");

const pool = new Pool({ connectionString });

const adapter = new PrismaPg(pool);  

export const client = new PrismaClient({ adapter });
