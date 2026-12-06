import { useEffect, useRef, useState, type ChangeEvent } from "react";
import VideoPlayerWIthMetaData from "./VideoPlayerWIthMetaData";

export default function VideoMetaInfo() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoMetaInfo, setVideoMetaInfo] = useState({});
  const [onDragover, setOnDragover] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  /// file validation handling

  const videoFormateValidater = (file: File): Boolean => {
    if (!file.type.startsWith("video/")) {
      setError("Please upload a vaild file");
      return false;
    }
    const MAX_SIZE = 500 * 1024 * 1024;

    if (file.size > MAX_SIZE) {
      setError("Video size should not exceed 500 MB.");
      return false;
    }
    return true;
  };

  /// handling upload video
  const handleVideoUplaod = (file: File) => {
    if (!file) return;
    if (!videoFormateValidater(file)) return;
    setVideoFile(file);
  };

  // handling upload video on drag
  const handleVideoUploadByDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    setOnDragover(false);
    if (!file) return;
    handleVideoUplaod(file);
  };

  // handling upload video on click
  const handleVideoUploadByClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const file = e.target?.files?.[0];
    if (!file) return;
    handleVideoUplaod(file);
    e.target.value = "";
  };
  useEffect(() => {
    const handleDragEnter = (e: DragEvent) => {
      e.preventDefault();
      setOnDragover(true);
    };
    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      if (e.relatedTarget === null) {
        setOnDragover(false);
      }
    };
    document.addEventListener("dragenter", handleDragEnter);
    document.addEventListener("dragleave", handleDragLeave);
    return () => {
      document.removeEventListener("dragenter", handleDragEnter);
      document.removeEventListener("dragleave", handleDragLeave);
    };
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (error) {
      timer = setTimeout(() => {
        setError("");
      }, 3000);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [error]);

  return (
    <div className="text-neutral-300 my-20 ">
      <h1 className="text-center mb-4 text-xl">Video Inspector </h1>
      {videoFile ? (
        <VideoPlayerWIthMetaData file={videoFile} />
      ) : (
        <div className="w-full">
          <div
            onDragOver={(e) => {
              e.preventDefault();
            }}
            onDrop={handleVideoUploadByDrag}
            onClick={() => {
              inputRef.current?.click();
            }}
            className={`lg:w-xl w-full ${onDragover ? "bg-yellow-500/20" : "bg-neutral-900"} hover:bg-neutral-800  min-h-44 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer border border-dashed `}
          >
            {onDragover ? (
              <p className="text-center text-white font-semibold ">Drop here</p>
            ) : (
              <div className="w-10/12 text-center flex items-center justify-center flex-col gap-4">
                <div className="rounded-lg w-fit  bg-amber-300/5 p-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6  text-yellow-500 "
                  >
                    <path d="M20.4668 8.69379L20.7134 8.12811C21.1529 7.11947 21.9445 6.31641 22.9323 5.87708L23.6919 5.53922C24.1027 5.35653 24.1027 4.75881 23.6919 4.57612L22.9748 4.25714C21.9616 3.80651 21.1558 2.97373 20.7238 1.93083L20.4706 1.31953C20.2942 0.893489 19.7058 0.893489 19.5293 1.31953L19.2761 1.93083C18.8442 2.97373 18.0384 3.80651 17.0252 4.25714L16.308 4.57612C15.8973 4.75881 15.8973 5.35653 16.308 5.53922L17.0677 5.87708C18.0555 6.31641 18.8471 7.11947 19.2866 8.12811L19.5331 8.69379C19.7136 9.10792 20.2864 9.10792 20.4668 8.69379ZM14.3075 3H14.3414C14.1203 3.62556 14 4.29873 14 5C14 5.70127 14.1203 6.37444 14.3414 7H11.9981L14.3075 3ZM20 11V19H4V6.46076L5.99807 3H2.9918C2.45531 3 2 3.44476 2 3.9934V20.0066C2 20.5551 2.44405 21 2.9918 21H21.0082C21.5447 21 22 20.5552 22 20.0066V11H20ZM8.30747 3L5.99807 7H9.68867L11.9981 3H8.30747Z"></path>
                  </svg>
                </div>
                <p className="">Drag and Drop Your Video</p>
                <div className="space-y-1">
                  <p className="text-xs text-neutral-600 ">
                    or browse files from your computer
                  </p>
                  <button className="cursor-pointer px-4 py-1 bg-yellow-600 text-white text-xs font-semibold rounded">
                    Browse Video
                  </button>
                  <p className="text-[10px] text-neutral-600">
                    MP4, WebM, MOV · Max 500 MB
                  </p>
                </div>
              </div>
            )}
          </div>
          <input
            className="hidden"
            ref={inputRef}
            type="file"
            accept="video/*"
            onChange={handleVideoUploadByClick}
          />
        </div>
      )}
      {videoFile && (
        <button
          className="px-2 py-1 rounded bg-yellow-600 mt-4 font-medium text-xs cursor-pointer text-white"
          onClick={() => setVideoFile(null)}
        >
          Change the Video
        </button>
      )}
      {error && (
        <div className="px-4 bg-neutral-100 py-2 rounded fixed top-10 left-1/2 -translate-x-1/2">
          <p className="text-red-600 text-xs font-semibold">{error}</p>
        </div>
      )}
    </div>
  );
}
