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

type VideoMetaInfoProps = {
  metadata: VideoMetadata | null;
};

export function VideoDetail({ metadata }: VideoMetaInfoProps) {

  if (!metadata) return null;

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} Bytes`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KB`;

    if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(2)} MB`;

    return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
  };

  const formatDuration = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "Unknown";

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return [hours, minutes, remainingSeconds]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  };

  const details = [
    ["File Name", metadata.name],
    ["File Type", metadata.type || "Unknown"],
    ["File Size", formatSize(metadata.size)],
    ["Last Modified", metadata.lastModified],
    ["Duration", formatDuration(metadata.duration)],
    ["Resolution", `${metadata.width} × ${metadata.height}`],
    ["Aspect Ratio", metadata.aspectRatio],
  ];

  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-neutral-900 p-5">
      <h2 className="mb-5 text-lg font-semibold text-white">
        Video Information
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {details.map(([label, value]) => (
          <div key={label} className="rounded-lg bg-neutral-800/70 p-3">
            <p className="text-xs text-neutral-400">{label}</p>
            <p className="mt-1 break-all text-sm text-white">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
