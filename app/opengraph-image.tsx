import { ImageResponse } from "next/og";

import {
  POSITIONING_JOB_TITLE,
  SITE_ENTITY_SHORT_TAGLINE,
} from "@/lib/site-positioning";
import { SITE_NAME } from "@/lib/site";
import { OG_SOCIAL_IMAGE_SIZE } from "@/lib/og-social";

export const runtime = "edge";
export const alt = "Yogish Sekhar — Semiconductor Engineering Executive";
export const size = OG_SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";

async function loadInterSemiBold(): Promise<ArrayBuffer> {
  const response = await fetch(
    "https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYAZs.woff"
  );
  if (!response.ok) {
    throw new Error(`Failed to load Inter font: ${response.status}`);
  }
  return response.arrayBuffer();
}

export default async function OgImage() {
  const fontData = await loadInterSemiBold();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0b0d10",
          padding: "72px",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            display: "flex",
            marginBottom: 28,
            padding: "10px 18px",
            borderRadius: 999,
            border: "1px solid rgba(167,243,208,0.28)",
            background: "rgba(167,243,208,0.08)",
            color: "#a7f3d0",
            fontSize: 22,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          {POSITIONING_JOB_TITLE}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 600,
            color: "#eef2f6",
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            marginBottom: 28,
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#a7b0bc",
            lineHeight: 1.35,
            maxWidth: 900,
          }}
        >
          {SITE_ENTITY_SHORT_TAGLINE}
        </div>
      </div>
    ),
    {
      ...OG_SOCIAL_IMAGE_SIZE,
      fonts: [
        {
          name: "Inter",
          data: fontData,
          style: "normal",
          weight: 600,
        },
      ],
    }
  );
}
