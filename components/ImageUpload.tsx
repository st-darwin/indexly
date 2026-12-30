"use client";

import { type ReactNode, useRef, useState } from "react";
import config from "@/lib/config";
import { ImageKitProvider, Image, upload } from "@imagekit/next";

interface ImageUploadProps {
  value?: string;
  onFileChange: (url: string) => void;
  placeholder?: ReactNode;
}

const DefaultUploadCardSvg = () => (
  <svg
    viewBox="0 0 380 148"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-32 w-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="ikUploadFrame"
        x1="0"
        y1="0"
        x2="380"
        y2="148"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#191f33" />
        <stop offset="100%" stopColor="#0f131f" />
      </linearGradient>
      <linearGradient
        id="ikUploadBeam"
        x1="190"
        y1="22"
        x2="190"
        y2="86"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#d6e0ff" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.45" />
      </linearGradient>
    </defs>

    <rect
      x="1"
      y="1"
      width="378"
      height="146"
      rx="16"
      fill="url(#ikUploadFrame)"
      stroke="rgba(214, 224, 255, 0.14)"
      strokeDasharray="6 6"
    />

    <rect
      x="28"
      y="28"
      width="74"
      height="92"
      rx="12"
      fill="rgba(13, 15, 23, 0.45)"
      stroke="rgba(214, 224, 255, 0.08)"
    />
    <circle
      cx="65"
      cy="59"
      r="12"
      stroke="rgba(214, 224, 255, 0.18)"
      strokeWidth="1.5"
    />
    <path
      d="M46 92C49.5 82 56.5 78 65 78C73.5 78 80.5 82 84 92"
      stroke="rgba(214, 224, 255, 0.18)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    <path
      d="M156 30H144C139.582 30 136 33.5817 136 38V50"
      stroke="rgba(214, 224, 255, 0.35)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M224 30H236C240.418 30 244 33.5817 244 38V50"
      stroke="rgba(214, 224, 255, 0.35)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M156 102H144C139.582 102 136 98.4183 136 94V82"
      stroke="rgba(214, 224, 255, 0.2)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M224 102H236C240.418 102 244 98.4183 244 94V82"
      stroke="rgba(214, 224, 255, 0.2)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    <circle
      cx="190"
      cy="62"
      r="24"
      fill="rgba(37, 99, 235, 0.14)"
      stroke="rgba(214, 224, 255, 0.22)"
    />
    <path
      d="M190 73V51M190 51L181.5 59.5M190 51L198.5 59.5"
      stroke="url(#ikUploadBeam)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <rect
      x="132"
      y="114"
      width="116"
      height="7"
      rx="3.5"
      fill="rgba(244, 246, 248, 0.65)"
    />
    <rect
      x="154"
      y="127"
      width="72"
      height="5"
      rx="2.5"
      fill="rgba(141, 150, 176, 0.42)"
    />

    <rect
      x="284"
      y="42"
      width="64"
      height="22"
      rx="11"
      fill="rgba(214, 224, 255, 0.06)"
      stroke="rgba(214, 224, 255, 0.14)"
    />
    <rect
      x="298"
      y="50"
      width="36"
      height="6"
      rx="3"
      fill="rgba(214, 224, 255, 0.55)"
    />

    <rect
      x="284"
      y="72"
      width="64"
      height="22"
      rx="11"
      fill="rgba(214, 224, 255, 0.05)"
      stroke="rgba(214, 224, 255, 0.1)"
    />
    <rect
      x="296"
      y="80"
      width="40"
      height="6"
      rx="3"
      fill="rgba(141, 150, 176, 0.45)"
    />
  </svg>
);

const authenticator = async () => {
  const endpoint = config.env.apiEndpoint
    ? `${config.env.apiEndpoint.replace(/\/$/, "")}/api/auth/imagekit`
    : "/api/auth/imagekit";

  const res = await fetch(endpoint);

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(
      `Failed ImageKit authenticator (${res.status}): ${errText}`
    );
  }

  const data = (await res.json()) as {
    signature: string;
    expire: number;
    token: string;
  };

  return {
    signature: data.signature,
    expire: data.expire,
    token: data.token,
  };
};

const ImageUpload = ({
  value,
  onFileChange,
  placeholder,
}: ImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [filePath, setFilePath] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    env: {
      imagekit: { publicKey, urlEndpoint },
    },
  } = config;

  const handleUpload = async (file: File) => {
    setError(null);
    setIsUploading(true);

    try {
      const { signature, expire, token } = await authenticator();

      const response = await upload({
        file,
        fileName: file.name,
        publicKey,
        signature,
        expire,
        token,
        folder: "/university-cards",
      });

      if (response.filePath) {
        setFilePath(response.filePath);
      }

      if (response.url) {
        onFileChange(response.url);
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Image upload failed.";
      setError(message);
    } finally {
      setIsUploading(false);
    }
  };

  const hasPreview = Boolean(filePath || value);

  return (
    <ImageKitProvider urlEndpoint={urlEndpoint}>
      <div className="space-y-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              void handleUpload(file);
            }
          }}
        />

        {!hasPreview && (
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="w-full cursor-pointer rounded-2xl text-left transition-opacity hover:opacity-95 disabled:cursor-not-allowed"
          >
            {placeholder ?? <DefaultUploadCardSvg />}
          </button>
        )}

        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
          className="form-btn"
        >
          {isUploading
            ? "Uploading ID card..."
            : hasPreview
              ? "Replace University ID Card"
              : "Upload University ID Card"}
        </button>

        {error && (
          <p role="alert" className="text-xs text-red-300">
            {error}
          </p>
        )}

        {filePath && (
          <div className="overflow-hidden rounded-xl border border-light-100/10 bg-dark-100/75 p-2">
            <Image
              src={filePath}
              alt="Uploaded university ID card"
              width={480}
              height={300}
              className="h-40 w-full rounded-lg object-cover"
            />
          </div>
        )}
      </div>
    </ImageKitProvider>
  );
};

export default ImageUpload;
