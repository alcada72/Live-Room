import { hash } from "bcrypt-ts";
import { prisma } from "./config/prisma.js";

async function main() {
  const mockUser = {
    name: "Alcada Kilundica",
    email: "alcada300@gmail.com",
    password: "Alcada945",
    telefone: "+244945724107",
  };

  await prisma.$transaction(async (trx) => {
    const existingPhone = await trx.user.findUnique({
      where: {
        telefone: mockUser.telefone,
      },
    });

    if (existingPhone && existingPhone.email !== mockUser.email) {
      throw new Error("Telefone já utilizado por outro utilizador");
    }

    const hashedPassword = await hash(mockUser.password, 10);

    await trx.user.upsert({
      where: {
        email: mockUser.email,
      },
      update: {
        name: mockUser.name,
        telefone: mockUser.telefone,
        password: hashedPassword,
      },
      create: {
        name: mockUser.name,
        email: mockUser.email,
        telefone: mockUser.telefone,
        password: hashedPassword,
        config: {
          create: {
            lang: "pt",
          },
        },
      },
    });
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("GUARDANDO DADOS COM SUCESSO.");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    console.log("DADOS GUARDADOS COM SUCESSO.");

    await prisma.$disconnect();
  });
