class CallInstance {
  private static activeCalls = new Map<string, Call>();

  static create(id: string, to: string, from: string): Call {
    if (this.activeCalls.has(id)) {
      throw new Error("Call already exists.");
    }

    const now = new Date();

    const call: Call = {
      id,
      to,
      from,
      status: CallStatus.PENDING,
      createdAt: now,
      updatedAt: now,
    };

    this.activeCalls.set(id, call);

    return call;
  }

  static get(id: string): Call | undefined {
    return this.activeCalls.get(id);
  }

  static getAll(): Call[] {
    return Array.from(this.activeCalls.values());
  }

  static getByUser(userId: string): Call[] {
    return this.getAll().filter(
      (call) => call.from === userId || call.to === userId,
    );
  }

  // Atualizar estado da chamada
  static updateStatus(id: string, status: CallStatus): Call {
    const call = this.activeCalls.get(id);

    if (!call) {
      throw new Error("Call not found.");
    }

    const updatedCall: Call = {
      ...call,
      status,
      updatedAt: new Date(),
    };

    this.activeCalls.set(id, updatedCall);

    return updatedCall;
  }

  static exists(id: string): boolean {
    return this.activeCalls.has(id);
  }

  static hasActiveCall(userId: string): boolean {
    return this.getAll().some(
      (call) =>
        (call.from === userId || call.to === userId) &&
        [
          CallStatus.PENDING,
          CallStatus.RINGING,
          CallStatus.ACCEPTED,
          CallStatus.RUNNING,
        ].includes(call.status),
    );
  }

  static remove(id: string): boolean {
    return this.activeCalls.delete(id);
  }

  static clear(): void {
    this.activeCalls.clear();
  }

  static count(): number {
    return this.activeCalls.size;
  }
}

export default CallInstance;
