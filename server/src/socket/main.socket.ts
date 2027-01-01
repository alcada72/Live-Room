import type { Server } from "socket.io";
import userService from "../services/user.service.js";
import { SOCKET_EVENTS } from "./events.socket.js";
import OnlineUsers from "./userInstance.socket.js";
import CallHandlers from "./handlers/call.handlers.js";

async function mainSocket(io: Server) {
  io.on(SOCKET_EVENTS.CONNECT, async (socket) => {
    try {
      const user = socket.data.user as User;

      if (!user?.id) {
        socket.disconnect(true);
        return;
      }

      await socket.join(`user:${user.id}`);

      OnlineUsers.addUser(user.id, socket.id);

      const wasonline = OnlineUsers.isUserOnline(user.id);

      if (!wasonline) await userService.changeOnlineStatus(user.id, true);

      new CallHandlers(io, socket);

      console.log(`O utilizador ${user.name} conectou-se à APP`);

      socket.on(SOCKET_EVENTS.DISCONNECT, async (reason) => {
        try {
          OnlineUsers.removeSocket(user.id, socket.id);

          const online = OnlineUsers.isUserOnline(user.id);

          if (online) await userService.changeOnlineStatus(user.id, false);

          console.log(
            `O utilizador ${user.name} desconectou-se | Motivo: ${reason}`,
          );
        } catch (error) {
          console.error("Erro ao desconectar socket:", error);
        }
      });
    } catch (error) {
      console.error("Erro ao conectar socket:", error);
      socket.disconnect(true);
    }
  });
}

export default mainSocket;
