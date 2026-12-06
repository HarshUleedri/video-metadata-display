import { useEffect, useRef, useState } from "react";
import { VideoDetail } from "./VideoDetail";
type VideoMetadata = {
  name: string;
  type: string;
  size: number;
  lastModified: string;

  duration: number;
  width: number;
  height: number;
  aspectRatio: string;
};
export default function VideoPlayerWIthMetaData({ file }: { file: File }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoUrl, setvideoUrl] = useState<string>("");
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [videoIsPlaying, setVideoIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(5);
  const [isLoop, setIsLoop] = useState<boolean>(false);
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setvideoUrl(url);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  const handleSeek = (value: number) => {
    if (!videoRef.current) return;

    videoRef.current.currentTime = value;
    setCurrentTime(value);
  };

  const formatTIme = (time: number) => {
    if (!Number.isFinite(time)) return "0:00";
    const minute = Math.floor(time / 60);
    const second = Math.floor(time % 60);
    return `${minute}:${String(second).padStart(2, "0")}`;
  };
  const handleVolume = (value: number) => {
    if (!videoRef.current) return;
    videoRef.current.volume = value;
    setVolume(value);
  };

  const handleFullScreen = () => {
    const video = videoRef.current;
    if (!video) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      video.parentElement?.requestFullscreen();
    }
  };

  return (
    <div>
      <div className="max-w-xl w-full mx-auto relative rounded-xl overflow-hidden border border-white/20 bg-[#111] shadow-2xl ">
        <div className="relative group bg-black aspect-video">
          {videoUrl && (
            <video
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  togglePlay();
                }
              }}
              loop={isLoop}
              preload="metadata"
              className="size-full object-contain"
              src={videoUrl}
              ref={videoRef}
              onTimeUpdate={(e) => {
                setCurrentTime(e.currentTarget.currentTime);
              }}
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration);

                const video = e.currentTarget;

                const width = video.videoWidth;
                const height = video.videoHeight;

                setDuration(video.duration);

                setMetadata({
                  name: file.name,
                  type: file.type,
                  size: file.size,
                  lastModified: new Date(file.lastModified).toLocaleString(),

                  duration: video.duration,
                  width,
                  height,
                  aspectRatio: `${width}:${height}`,
                });
              }}
              onPlay={() => setVideoIsPlaying(true)}
              onPause={() => setVideoIsPlaying(false)}
              onEnded={() => setVideoIsPlaying(false)}
            />
          )}
          {!videoIsPlaying && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-black text-2xl shadow-xl transition hover:scale-110 "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-8 text-amber-500"
              >
                <path d="M19.376 12.4161L8.77735 19.4818C8.54759 19.635 8.23715 19.5729 8.08397 19.3432C8.02922 19.261 8 19.1645 8 19.0658V4.93433C8 4.65818 8.22386 4.43433 8.5 4.43433C8.59871 4.43433 8.69522 4.46355 8.77735 4.5183L19.376 11.584C19.6057 11.7372 19.6678 12.0477 19.5146 12.2774C19.478 12.3323 19.4309 12.3795 19.376 12.4161Z"></path>
              </svg>
            </button>
          )}
        </div>
        {/*
      controls
       */}
        <div className="bg-neutral-800/20 absolute rounded-lg bottom-2 mx-2 left-0 space-y-2 right-0 px-4 pt-2 pb-4">
          <input
            type="range"
            min={0}
            max={duration || 0}
            value={currentTime}
            onChange={(e) => handleSeek(Number(e.target.value))}
            className="w-full h-1 cursor-pointer accent-amber-500"
          />
          {/*  controls */}
          <div className="flex items-center justify-between text-sm text-neutral-300">
            <div className="flex items-center justify-center gap-4">
              <button
                className="t"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
              >
                {videoIsPlaying ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4 text-white text-xl hover:text-amber-400"
                  >
                    <path d="M6 5H8V19H6V5ZM16 5H18V19H16V5Z"></path>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4 text-white text-xl hover:text-amber-400"
                  >
                    <path d="M19.376 12.4161L8.77735 19.4818C8.54759 19.635 8.23715 19.5729 8.08397 19.3432C8.02922 19.261 8 19.1645 8 19.0658V4.93433C8 4.65818 8.22386 4.43433 8.5 4.43433C8.59871 4.43433 8.69522 4.46355 8.77735 4.5183L19.376 11.584C19.6057 11.7372 19.6678 12.0477 19.5146 12.2774C19.478 12.3323 19.4309 12.3795 19.376 12.4161Z"></path>
                  </svg>
                )}
              </button>

              <span className="text-xs font-mono tabular-nums">
                {formatTIme(currentTime)} /{formatTIme(duration)}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-5"
                  >
                    <path d="M8.88889 16.0001H5C4.44772 16.0001 4 15.5524 4 15.0001V9.00007C4 8.44778 4.44772 8.00007 5 8.00007H8.88889L14.1834 3.66821C14.3971 3.49335 14.7121 3.52485 14.887 3.73857C14.9601 3.8279 15 3.93977 15 4.05519V19.9449C15 20.2211 14.7761 20.4449 14.5 20.4449C14.3846 20.4449 14.2727 20.405 14.1834 20.3319L8.88889 16.0001ZM18.8631 16.5911L17.4411 15.1691C18.3892 14.4376 19 13.2902 19 12.0001C19 10.5697 18.2493 9.31476 17.1203 8.60766L18.5589 7.16906C20.0396 8.26166 21 10.0187 21 12.0001C21 13.8422 20.1698 15.4905 18.8631 16.5911Z"></path>
                  </svg>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.005}
                  value={volume}
                  className="accent-amber-500 h-1  [&::-webkit-slider-thumb]:h-1
  [&::-webkit-slider-thumb]:w-1"
                  onChange={(e) => handleVolume(Number(e.target.value))}
                />
              </div>
              <button
                className="text-lg hover:text-amber-400"
                onClick={handleFullScreen}
              >
                {document.fullscreenElement ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4"
                  >
                    <path d="M18 7H22V9H16V3H18V7ZM8 9H2V7H6V3H8V9ZM18 17V21H16V15H22V17H18ZM8 15V21H6V17H2V15H8Z"></path>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4"
                  >
                    <path d="M16 3H22V9H20V5H16V3ZM2 3H8V5H4V9H2V3ZM20 19V15H22V21H16V19H20ZM4 19H8V21H2V15H4V19Z"></path>
                  </svg>
                )}
              </button>
              <button onClick={() => setIsLoop((prev) => !prev)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`size-5 hover:text-amber-500 ${isLoop ? "text-amber-500" : "text-white"}`}
                >
                  <path d="M3 12C3 10.067 4.567 8.5 6.5 8.5C7.7035 8.5 8.51959 8.9338 9.19914 9.61336C9.9255 10.3397 10.4851 11.3322 11.1258 12.4856L11.1595 12.5462C11.7605 13.6283 12.4431 14.8573 13.3866 15.8009C14.3946 16.8088 15.7035 17.5 17.5 17.5C20.5376 17.5 23 15.0376 23 12C23 8.96243 20.5376 6.5 17.5 6.5C15.8394 6.5 14.3508 7.2359 13.3423 8.39937C13.7887 9.05406 14.1574 9.70577 14.464 10.2574C15.0681 9.20718 16.2014 8.5 17.5 8.5C19.433 8.5 21 10.067 21 12C21 13.933 19.433 15.5 17.5 15.5C16.2965 15.5 15.4804 15.0662 14.8009 14.3866C14.0745 13.6603 13.5149 12.6678 12.8742 11.5144L12.8405 11.4538C12.2395 10.3717 11.5569 9.14265 10.6134 8.19914C9.60541 7.1912 8.2965 6.5 6.5 6.5C3.46243 6.5 1 8.96243 1 12C1 15.0376 3.46243 17.5 6.5 17.5C8.16056 17.5 9.64923 16.7641 10.6577 15.6006C10.2113 14.9459 9.84262 14.2942 9.53605 13.7426C8.93194 14.7928 7.79856 15.5 6.5 15.5C4.567 15.5 3 13.933 3 12Z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <VideoDetail metadata={metadata} />
    </div>
  );
}
