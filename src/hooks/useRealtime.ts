"use client";

import { useEffect, useRef } from "react";
import { Centrifuge } from "centrifuge";

interface RealtimeOptions {
  token: string;
  channel: string;
  onMessage: (data: any) => void;
}

const WS_URL = process.env.NEXT_PUBLIC_CENTRIFUGO_WS_URL || "ws://localhost:8000/connection/websocket";

export function useRealtime({ token, channel, onMessage }: RealtimeOptions) {
  const centrifugeRef = useRef<Centrifuge | null>(null);

  useEffect(() => {
    if (!token) return;

    const centrifuge = new Centrifuge(WS_URL, {
      token: token,
    });

    const sub = centrifuge.newSubscription(channel);

    sub.on("publication", (ctx) => {
      onMessage(ctx.data);
    });

    sub.subscribe();
    centrifuge.connect();

    centrifugeRef.current = centrifuge;

    return () => {
      centrifuge.disconnect();
    };
  }, [token, channel, onMessage]);

  return centrifugeRef.current;
}
