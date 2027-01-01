type UserId = string;
type SocketId = string;

class OnlineUsers {
  private static usuariosOnline = new Map<UserId, Set<SocketId>>();

  static addUser(userId: UserId, socketId: SocketId): void {
    if (!userId || !socketId) return;

    if (!this.usuariosOnline.has(userId)) {
      this.usuariosOnline.set(userId, new Set());
    }

    this.usuariosOnline.get(userId)!.add(socketId);
  }

  static removeSocket(userId: UserId, socketId: SocketId): boolean {
    const sockets = this.usuariosOnline.get(userId);

    if (!sockets) return false;

    const removed = sockets.delete(socketId);

    if (sockets.size === 0) {
      this.usuariosOnline.delete(userId);
    }

    return removed;
  }

  static removeUser(userId: UserId): boolean {
    return this.usuariosOnline.delete(userId);
  }

  static isUserOnline(userId: UserId): boolean {
    return (this.usuariosOnline.get(userId)?.size ?? 0) > 0;
  }

  static hasSocket(userId: UserId, socketId: SocketId): boolean {
    return this.usuariosOnline.get(userId)?.has(socketId) ?? false;
  }

  static getUserSockets(userId: UserId): SocketId[] {
    return [...(this.usuariosOnline.get(userId) ?? [])];
  }

  static getOnlineUsers(): UserId[] {
    return [...this.usuariosOnline.keys()];
  }

  static getAllSockets(): SocketId[] {
    return [...this.usuariosOnline.values()].flatMap((sockets) => [...sockets]);
  }

  static getAllUsers(): Record<UserId, SocketId[]> {
    return Object.fromEntries(
      [...this.usuariosOnline.entries()].map(([userId, sockets]) => [
        userId,
        [...sockets],
      ]),
    );
  }

  static countUsers(): number {
    return this.usuariosOnline.size;
  }

  static countSockets(): number {
    let total = 0;

    for (const sockets of this.usuariosOnline.values()) {
      total += sockets.size;
    }

    return total;
  }

  static countUserSockets(userId: UserId): number {
    return this.usuariosOnline.get(userId)?.size ?? 0;
  }

  static findUserBySocket(socketId: SocketId): UserId | null {
    for (const [userId, sockets] of this.usuariosOnline) {
      if (sockets.has(socketId)) {
        return userId;
      }
    }

    return null;
  }

  static hasSocketConnected(socketId: SocketId): boolean {
    return this.findUserBySocket(socketId) !== null;
  }

  static removeSocketGlobally(socketId: SocketId): boolean {
    const userId = this.findUserBySocket(socketId);

    if (!userId) return false;

    return this.removeSocket(userId, socketId);
  }

  static getStats() {
    return {
      onlineUsers: this.countUsers(),
      totalSockets: this.countSockets(),
      users: this.getAllUsers(),
    };
  }

  static clear(): void {
    this.usuariosOnline.clear();
  }

  static transferSocket(
    oldUserId: UserId,
    newUserId: UserId,
    socketId: SocketId,
  ): boolean {
    if (!this.hasSocket(oldUserId, socketId)) {
      return false;
    }

    this.removeSocket(oldUserId, socketId);
    this.addUser(newUserId, socketId);

    return true;
  }
}

export default OnlineUsers;
