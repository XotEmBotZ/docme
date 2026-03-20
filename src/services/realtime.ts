import { SignJWT } from "jose";

const CENTRIFUGO_URL = process.env.CENTRIFUGO_URL || "http://localhost:8000";
const CENTRIFUGO_API_KEY = process.env.CENTRIFUGO_API_KEY || "";
const CENTRIFUGO_SECRET = process.env.CENTRIFUGO_SECRET || "";

export async function generateCentrifugoToken(userId: string): Promise<string> {
  const secret = new TextEncoder().encode(CENTRIFUGO_SECRET);
  const token = await new SignJWT({ sub: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(secret);
  return token;
}

export async function publishRealtimeEvent(channel: string, data: any) {
  try {
    const response = await fetch(`${CENTRIFUGO_URL}/api/publish`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `apikey ${CENTRIFUGO_API_KEY}`,
      },
      body: JSON.stringify({
        method: "publish",
        params: {
          channel,
          data,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Centrifugo Publish Error:", error);
    }
  } catch (error) {
    console.error("Realtime Publish Failed:", error);
  }
}
