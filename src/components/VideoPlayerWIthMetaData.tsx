import { useEffect, useRef, useState } from "react";

export default function VideoPlayerWIthMetaData({ file }: { file: File }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoUrl, setvideoUrl] = useState<string>("");
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [videoIsPlaying, setVideoIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(5);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setvideoUrl(url);
  }, []);

  return (
    <div>
      {videoUrl && (
        <video
          className="size-full object-contain"
          src={videoUrl}
          ref={videoRef}
          onTimeUpdate={(e) => {
            setCurrentTime(e.currentTarget.currentTime);
          }}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration);
          }}
          onPlay={() => setVideoIsPlaying(true)}
          onPause={() => setVideoIsPlaying(false)}
          onEnded={() => setVideoIsPlaying(false)}
        />
      )}
    </div>
  );
}
