import type { Server, Socket } from "socket.io";

import { SOCKET_EVENTS } from "../events.socket.js";
import CallInstance from "../callInstance.socket.js";

class CallHandlers {
  constructor(
    private io: Server,
    private socket: Socket,
  ) {
    this.Setup();
  }

  private Setup(): void {
    this.socket.on(SOCKET_EVENTS.CALL_INITIATE, this.Initiate.bind(this));

    this.socket.on(SOCKET_EVENTS.CALL_ACCEPT, this.Accept.bind(this));

    this.socket.on(SOCKET_EVENTS.CALL_REJECT, this.Reject.bind(this));

    this.socket.on(SOCKET_EVENTS.CALL_CANCEL, this.Cancel.bind(this));

    this.socket.on(SOCKET_EVENTS.CALL_END, this.End.bind(this));
  }

  private Initiate(data: Call): void {
    try {
      const call = CallInstance.create(data.id, data.to, data.from);

      CallInstance.updateStatus(data.id, CallStatus.RINGING);

      this.io.to(`user:${data.to}`).emit(SOCKET_EVENTS.CALL_INCOMING, call);

      this.socket.emit(
        SOCKET_EVENTS.CALL_STATUS_UPDATED,
        CallInstance.get(data.id),
      );
    } catch (error) {
      this.Error(error);
    }
  }

  private Accept(data: { id: string }): void {
    try {
      const call = CallInstance.get(data.id);

      if (!call || call.to !== this.socket.data.userId) {
        throw new Error("Call not found or unauthorized.");
      }

      const updated = CallInstance.updateStatus(data.id, CallStatus.ACCEPTED);

      this.io
        .to(`user:${call.from}`)
        .emit(SOCKET_EVENTS.CALL_ACCEPTED, updated);

      this.socket.emit(SOCKET_EVENTS.CALL_STATUS_UPDATED, updated);
    } catch (error) {
      this.Error(error);
    }
  }

  private Reject(data: { id: string }): void {
    this.Finish(data.id, CallStatus.REJECTED, SOCKET_EVENTS.CALL_REJECTED);
  }

  private Cancel(data: { id: string }): void {
    this.Finish(data.id, CallStatus.CANCELLED, SOCKET_EVENTS.CALL_CANCELLED);
  }

  private End(data: { id: string }): void {
    this.Finish(data.id, CallStatus.COMPLETED, SOCKET_EVENTS.CALL_ENDED);
  }

  private Finish(id: string, status: CallStatus, event: string): void {
    try {
      const call = CallInstance.get(id);

      if (!call) {
        throw new Error("Call not found.");
      }

      const userId = this.socket.data.userId;

      if (userId !== call.from && userId !== call.to) {
        throw new Error("Unauthorized.");
      }

      const updated = CallInstance.updateStatus(id, status);

      this.io
        .to(`user:${call.from}`)
        .to(`user:${call.to}`)
        .emit(event, updated);

      CallInstance.remove(id);
    } catch (error) {
      this.Error(error);
    }
  }

  private Error(error: unknown): void {
    this.socket.emit(SOCKET_EVENTS.CALL_ERROR, {
      message:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.",
    });
  }
}

export default CallHandlers;
