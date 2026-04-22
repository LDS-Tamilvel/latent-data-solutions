import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { learningTracks } from "../lib/site-content";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash(process.env.ADMIN_PASSWORD ?? "LDS_Admin@2026", 12);
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@latentdata.com";

  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL ?? "admin@latentdata.com" },
    update: {},
    create: {
      name: "Latent Data Admin",
      email: adminEmail,
      password,
      role: "ADMIN"
    }
  });

  for (const [index, track] of learningTracks.entries()) {
    await prisma.track.upsert({
      where: { slug: track.slug },
      update: {
        title: track.title,
        category: track.category,
        duration: track.duration,
        level: track.level,
        tagline: track.tagline,
        summary: track.summary,
        capstone: track.capstone,
        certification: track.certification,
        tools: JSON.stringify(track.tools),
        modules: JSON.stringify(track.modules),
        outcomes: JSON.stringify(track.outcomes),
        displayOrder: index + 1,
        featured: index < 2
      },
      create: {
        slug: track.slug,
        title: track.title,
        category: track.category,
        duration: track.duration,
        level: track.level,
        tagline: track.tagline,
        summary: track.summary,
        capstone: track.capstone,
        certification: track.certification,
        tools: JSON.stringify(track.tools),
        modules: JSON.stringify(track.modules),
        outcomes: JSON.stringify(track.outcomes),
        displayOrder: index + 1,
        featured: index < 2
      }
    });
  }

  console.log(`Seed complete. Admin user: ${adminEmail}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
