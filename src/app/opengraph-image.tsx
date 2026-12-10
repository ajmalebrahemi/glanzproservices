import { ImageResponse } from "next/og";
import { emblemDataUrl } from "@/components/brand/emblem";
import { site } from "@/content/site";

export const alt = `${site.brand}. ${site.slogan}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const emblem = await emblemDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#101E30",
          color: "#F3F6F8",
        }}
      >
        <div style={{ width: 18, background: "#A6E52B" }} />
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px",
          }}
        >
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 1.5 }}>
            {site.name} · {site.city}
          </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <img src={emblem} width={150} height={97} alt="" style={{ marginRight: 24 }} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
                  {site.brand}®
                </div>
                <div style={{ marginTop: 8, fontSize: 32, fontWeight: 500 }}>
                  Gebäudereinigung &amp; Service
                </div>
              </div>
            </div>
            <div style={{ marginTop: 28, fontSize: 36, lineHeight: 1.3 }}>
              {site.slogan}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 28 }}>
            {site.street}, {site.postalCode} {site.city}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
