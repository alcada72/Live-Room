export class WebRTCService {
  private peer: RTCPeerConnection | null = null;
  private localStream: MediaStream | null = null;

  private onRemoteStream?: (stream: MediaStream) => void;
  private onIceCandidate?: (candidate: RTCIceCandidate) => void;
  private onConnectionChange?: (state: RTCPeerConnectionState) => void;

  constructor() {}

  // Inicializar conexão
  async initialize(): Promise<MediaStream> {
    this.localStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: true,
    });

    this.peer = new RTCPeerConnection({
      iceServers: [
        {
          urls: "stun:stun.l.google.com:19302",
        },
      ],
    });

    this.localStream.getTracks().forEach((track) => {
      this.peer?.addTrack(track, this.localStream!);
    });

    this.peer.ontrack = (event) => {
      const stream = event.streams[0];

      if (stream) {
        this.onRemoteStream?.(stream);
      }
    };

    this.peer.onicecandidate = (event) => {
      if (event.candidate) {
        this.onIceCandidate?.(event.candidate);
      }
    };

    this.peer.onconnectionstatechange = () => {
      if (this.peer) {
        this.onConnectionChange?.(this.peer.connectionState);
      }
    };

    return this.localStream;
  }

  // Criar Offer
  async createOffer(): Promise<RTCSessionDescriptionInit> {
    if (!this.peer) {
      throw new Error("WebRTC not initialized.");
    }

    const offer = await this.peer.createOffer();

    await this.peer.setLocalDescription(offer);

    return offer;
  }

  // Receber Offer
  async acceptOffer(
    offer: RTCSessionDescriptionInit,
  ): Promise<RTCSessionDescriptionInit> {
    if (!this.peer) {
      throw new Error("WebRTC not initialized.");
    }

    await this.peer.setRemoteDescription(new RTCSessionDescription(offer));

    const answer = await this.peer.createAnswer();

    await this.peer.setLocalDescription(answer);

    return answer;
  }

  // Receber Answer
  async acceptAnswer(answer: RTCSessionDescriptionInit): Promise<void> {
    if (!this.peer) {
      throw new Error("WebRTC not initialized.");
    }

    await this.peer.setRemoteDescription(new RTCSessionDescription(answer));
  }

  // Adicionar ICE Candidate
  async addIceCandidate(candidate: RTCIceCandidateInit): Promise<void> {
    if (!this.peer) {
      throw new Error("WebRTC not initialized.");
    }

    await this.peer.addIceCandidate(new RTCIceCandidate(candidate));
  }

  // Eventos
  setRemoteStreamCallback(callback: (stream: MediaStream) => void): void {
    this.onRemoteStream = callback;
  }

  setIceCandidateCallback(
    callback: (candidate: RTCIceCandidate) => void,
  ): void {
    this.onIceCandidate = callback;
  }

  setConnectionCallback(
    callback: (state: RTCPeerConnectionState) => void,
  ): void {
    this.onConnectionChange = callback;
  }

  // Microfone
  toggleMicrophone(enabled: boolean): void {
    this.localStream?.getAudioTracks().forEach((track) => {
      track.enabled = enabled;
    });
  }

  // Câmara
  toggleCamera(enabled: boolean): void {
    this.localStream?.getVideoTracks().forEach((track) => {
      track.enabled = enabled;
    });
  }

  // Encerrar
  close(): void {
    this.peer?.close();

    this.localStream?.getTracks().forEach((track) => {
      track.stop();
    });

    this.peer = null;
    this.localStream = null;
  }
}
