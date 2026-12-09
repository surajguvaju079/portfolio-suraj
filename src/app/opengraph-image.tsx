import { ImageResponse } from "next/og";
export const alt = "Suraj Guvaju — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#141716",
          color: "#f2f3ed",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
          }}
        >
          <span>Suraj Guvaju</span>
          <span style={{ color: "#a9afa9" }}>
            Software Engineer · Kathmandu, Nepal
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: -5,
            lineHeight: 1.1,
          }}
        >
          <span>Software for</span>
          <span style={{ color: "#ff8b5d" }}>the real world.</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 25,
            borderTop: "1px solid #3d423d",
            fontSize: 22,
          }}
        >
          <span>Web · Mobile · Backend · Delivery</span>
          <span>surajguvaju.com.np</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
