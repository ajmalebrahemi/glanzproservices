import { ImageResponse } from "next/og";
import { emblemDataUrl } from "@/components/brand/emblem";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const emblem = await emblemDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#101E30",
          borderRadius: 40,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={emblem} width={148} height={96} alt="" />
      </div>
    ),
    { ...size },
  );
}
