
export const SOCKET_EVENTS = {
  // CONNECTION
  CONNECT: "connect",
  DISCONNECT: "disconnect",
  CONNECT_ERROR: "connect_error",

  // CALL - Lifecycle
  CALL_INITIATE: "call:initiate",
  CALL_INCOMING: "call:incoming",
  CALL_RINGING: "call:ringing",
  CALL_ACCEPT: "call:accept",
  CALL_ACCEPTED: "call:accepted",
  CALL_REJECT: "call:reject",
  CALL_REJECTED: "call:rejected",
  CALL_CANCEL: "call:cancel",
  CALL_CANCELLED: "call:cancelled",
  CALL_END: "call:end",
  CALL_ENDED: "call:ended",

  // CALL - Status
  CALL_STATUS_UPDATE: "call:status:update",
  CALL_STATUS_UPDATED: "call:status:updated",

  // CALL - WebRTC Signaling
  CALL_OFFER: "call:offer",
  CALL_ANSWER: "call:answer",
  CALL_ICE_CANDIDATE: "call:ice-candidate",

  // CALL - Errors
  CALL_ERROR: "call:error",
  CALL_TIMEOUT: "call:timeout",
  CALL_MISSED: "call:missed",

  // GENERAL
  ERROR: "error",
} as const;

export type SocketEvent =
  (typeof SOCKET_EVENTS)[keyof typeof SOCKET_EVENTS];
