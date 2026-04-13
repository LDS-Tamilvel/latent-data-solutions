import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123_changeme", 12);

  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL ?? "admin@latentdata.com" },
    update: {},
    create: {
      name: "Latent Data Admin",
      email: process.env.ADMIN_EMAIL ?? "admin@latentdata.com",
      password,
      role: "ADMIN"
    }
  });

  console.log("Seed complete");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
