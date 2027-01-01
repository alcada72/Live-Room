import { Camera, CameraOff, MicIcon, MicOff, PhoneCall } from "lucide-react";
import { useEffect, useRef } from "react";

interface CallInterfaceProps {
  localStream?: MediaStream | null;
  remoteStream?: MediaStream | null;
  onToggleMic?: () => void;
  onToggleCamera?: () => void;
  onEndCall?: () => void;
  micEnabled?: boolean;
  cameraEnabled?: boolean;
}

export const CallInterface = ({
  localStream,
  remoteStream,
  onToggleMic,
  onToggleCamera,
  onEndCall,
  micEnabled = true,
  cameraEnabled = true,
}: CallInterfaceProps) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = localStream ?? null;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream ?? null;
    }
  }, [remoteStream]);

  return (
    <section className="relative flex-1 flex h-full w-full flex-col items-center justify-center overflow-hidden bg-neutral-950">
      {/* Remote video */}
      <div className="absolute inset-0">
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="h-full w-full object-cover"
        />
      </div>

      {/* Local video */}
      <div className="absolute right-5 top-5 z-10 h-36 w-28 overflow-hidden rounded-xl border border-white/20 bg-neutral-800 shadow-xl sm:h-44 sm:w-36">
        <video
          ref={localVideoRef}
          autoPlay
          muted
          playsInline
          className="h-full w-full object-cover"
        />
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 z-20 flex items-center gap-4 rounded-full bg-neutral-900/80 p-3 backdrop-blur-md">
        <button
          onClick={onToggleMic}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-700 text-white hover:bg-neutral-600"
          aria-label={micEnabled ? "Mute microphone" : "Unmute microphone"}
        >
          {micEnabled ? <MicIcon size={20} /> : <MicOff size={20} />}
        </button>

        <button
          onClick={onToggleCamera}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-700 text-white hover:bg-neutral-600"
          aria-label={cameraEnabled ? "Turn off camera" : "Turn on camera"}
        >
          {cameraEnabled ? <Camera size={20} /> : <CameraOff size={20} />}
        </button>

        <button
          onClick={onEndCall}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-700"
          aria-label="End call"
        >
          <PhoneCall size={20} />
        </button>
      </div>
    </section>
  );
};
