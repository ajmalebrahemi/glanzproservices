import { ImageResponse } from "next/og";
import { emblemDataUrl } from "@/components/brand/emblem";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const emblem = await emblemDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#101E30",
          borderRadius: 8,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={emblem} width={28} height={18} alt="" />
      </div>
    ),
    { ...size },
  );
}
