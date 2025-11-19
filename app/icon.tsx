import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 11,
          background: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "black",
          fontFamily: "serif",
          fontWeight: 600,
          letterSpacing: "0.5px",
        }}
      >
        AURÈLE
      </div>
    ),
    {
      ...size,
    }
  );
}
