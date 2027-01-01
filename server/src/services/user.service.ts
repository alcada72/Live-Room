import { prisma } from "../config/prisma.js";
import type { Prisma } from "../generated/prisma/client.js";

class UserService {
  public async create(data: Prisma.UserCreateInput) {
    return await prisma.$transaction(async (trx) => {
      const user = await trx.user.create({ data });
      await trx.config.create({
        data: {
          userId: user.id,
        },
      });
      return user;
    });
  }

  public async getUser(id: string) {
    const user = await prisma.user.findUnique({
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
      },
      where: {
        id,
      },
    });

    return user;
  }

  public async getUserByEmail(email: string) {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    return user;
  }

  public async changeOnlineStatus(userId: string, status: boolean) {
    return await prisma.user.update({
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
      },
      where: { id: userId },
      data: {
        isOnline: status,
      },
    });
  }
}

const userService = new UserService();

export default userService;
