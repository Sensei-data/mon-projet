import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function creerUtilisateur() {
  const utilisateur = await prisma.utilisateur.create({
    data: { nom: "Alex", email: "alex@test.com" },
  });
  console.log(utilisateur);
}

creerUtilisateur();