enum CallStatus {
  PENDING = "pending",
  RINGING = "ringing",
  ACCEPTED = "accepted",
  RUNNING = "running",
  COMPLETED = "completed",
  REJECTED = "rejected",
  MISSED = "missed",
  FAILED = "failed",
  CANCELLED = "cancelled",
}

interface Call {
  id: string;
  to: string;
  from: string;
  status: CallStatus;
  createdAt: Date;
  updatedAt: Date;
}
