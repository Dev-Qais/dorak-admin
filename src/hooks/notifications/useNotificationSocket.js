
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";

import useAuthStore from "../../features/auth/store/authStore";

const SOCKET_URL =
  "https://dorakapi-production.up.railway.app/notifications";

function useNotificationSocket() {
  const queryClient = useQueryClient();

  const receivedNotificationsRef = useRef(new Set());
  const audioContextRef = useRef(null);

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  const accessToken = useAuthStore(
    (state) => state.accessToken,
  );

  useEffect(() => {
    const unlockAudio = async () => {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      try {
        if (!audioContextRef.current) {
          audioContextRef.current = new AudioContextClass();
        }

        if (audioContextRef.current.state === "suspended") {
          await audioContextRef.current.resume();
        }
      } catch (error) {
        console.warn("Could not unlock notification audio:", error);
      }
    };

    document.addEventListener("pointerdown", unlockAudio);
    document.addEventListener("keydown", unlockAudio);

    return () => {
      document.removeEventListener("pointerdown", unlockAudio);
      document.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated || !accessToken) return;

    const playNotificationSound = () => {
      const context = audioContextRef.current;

      if (!context || context.state !== "running") return;

      const playTone = (frequency, startTime, duration, volume = 0.07) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, startTime);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(
          volume,
          startTime + 0.015,
        );
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          startTime + duration,
        );

        oscillator.connect(gain);
        gain.connect(context.destination);

        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
      };

      const now = context.currentTime;

      playTone(660, now, 0.12);
      playTone(880, now + 0.14, 0.16);
      playTone(1100, now + 0.34, 0.25, 0.055);
    };

    const socket = io(SOCKET_URL, {
      auth: {
        token: accessToken,
      },
      transports: ["websocket"],
    });

    socket.on("connect", () => {
      console.log("Notifications socket connected:", socket.id);
    });

    socket.on("notification", (notification) => {
      if (!notification?.id) return;

      if (receivedNotificationsRef.current.has(notification.id)) {
        return;
      }

      receivedNotificationsRef.current.add(notification.id);

      playNotificationSound();

      queryClient.setQueryData(
        ["notifications", "unread-count"],
        (oldData) => ({
          count: (oldData?.count ?? 0) + 1,
        }),
      );

      queryClient.setQueriesData(
        {
          queryKey: ["notifications"],
          predicate: (query) =>
            typeof query.queryKey[1] === "object" &&
            query.queryKey[1] !== null,
        },
        (oldData) => {
          if (!oldData?.items) return oldData;

          const alreadyExists = oldData.items.some(
            (item) => item.id === notification.id,
          );

          if (alreadyExists) return oldData;

          return {
            ...oldData,
            items: [notification, ...oldData.items].slice(
              0,
              oldData.limit ?? 5,
            ),
            total: (oldData.total ?? 0) + 1,
          };
        },
      );
    });

    socket.on("connect_error", (error) => {
      console.error("Notifications socket error:", error.message);
    });

    return () => {
      socket.disconnect();
    };
  }, [isAuthenticated, accessToken, queryClient]);
}

export default useNotificationSocket;
