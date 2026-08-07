import { prisma } from "./lib/prisma";

async function main() {
  const room = await prisma.room.create({
    data: { code: "test123" },
  });
  console.log("created room:", room);
}

main()
  .catch((err) => console.error(err))
  .finally(() => prisma.$disconnect());