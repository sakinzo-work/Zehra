import { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WEDDING_VIDEO_ID = "Pr__QtBWnb8";
/** Song has ~10s of silence at the start; begin (and loop back) from here. */
export const MUSIC_START_SECONDS = 10;
const PREF_KEY = "wedding-music-muted";
type VideoPlayer = { playVideo: () => void; pauseVideo: () => void; mute: () => void; unMute: () => void; setVolume: (volume: number) => void; destroy: () => void; seekTo: (seconds: number, allowSeekAhead: boolean) => void };
type YouTubeAPI = { Player: new (element: HTMLElement, options: { videoId: string; width: number; height: number; playerVars: Record<string, string | number>; events: { onReady: (event: { target: VideoPlayer }) => void; onStateChange: (event: { data: number }) => void; onError: () => void } }) => VideoPlayer };
declare global { interface Window { YT?: YouTubeAPI; onYouTubeIframeAPIReady?: () => void; } }
const preference = () => { try { return sessionStorage.getItem(PREF_KEY) === "true"; } catch { return false; } };

export function MusicPlayer() {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<VideoPlayer | null>(null);
  const interacted = useRef(false);
  const visible = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setMuted(preference());
    let disposed = false;
    const initialize = () => {
      if (disposed || !host.current || !window.YT || player.current) return;
      const mount = document.createElement("div");
      host.current.appendChild(mount);
      player.current = new window.YT.Player(mount, {
        videoId: WEDDING_VIDEO_ID, width: 200, height: 200,
        playerVars: { autoplay: 1, mute: 1, start: MUSIC_START_SECONDS, playsinline: 1, controls: 1, origin: window.location.origin, rel: 0 },
        events: {
          onReady: ({ target }) => {
            if (disposed) return;
            setReady(true); target.setVolume(60);
            if (interacted.current && !preference()) { target.unMute(); setMuted(false); }
            else { target.mute(); setMuted(true); }
            if (visible.current) target.playVideo();
          },
          onStateChange: ({ data }) => {
            if (disposed) return;
            if (data === 0) { player.current?.seekTo(MUSIC_START_SECONDS, true); player.current?.playVideo(); return; }
            setPlaying(data === 1);
          },
          onError: () => { if (!disposed) { setError(true); setPlaying(false); } },
        },
      });
    };
    const previous = window.onYouTubeIframeAPIReady;
    const callback = () => { previous?.(); initialize(); };
    window.onYouTubeIframeAPIReady = callback;
    if (window.YT?.Player) initialize();
    else if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement("script"); script.src = "https://www.youtube.com/iframe_api"; script.onerror = () => { if (!disposed) setError(true); }; document.head.appendChild(script);
    }
    const firstInteraction = (event: Event) => {
      if (event.target instanceof Element && event.target.closest("[data-music-control]")) return;
      interacted.current = true;
      if (!preference()) { player.current?.unMute(); setMuted(false); }
      if (visible.current) player.current?.playVideo();
      window.removeEventListener("click", firstInteraction, true);
      window.removeEventListener("keydown", firstInteraction, true);
    };
    window.addEventListener("click", firstInteraction, true);
    window.addEventListener("keydown", firstInteraction, true);
    return () => {
      disposed = true; player.current?.destroy(); player.current = null;
      if (window.onYouTubeIframeAPIReady === callback) {
        if (previous) window.onYouTubeIframeAPIReady = previous;
        else delete window.onYouTubeIframeAPIReady;
      }
      window.removeEventListener("click", firstInteraction, true); window.removeEventListener("keydown", firstInteraction, true);
    };
  }, []);
  const toggleMute = () => {
    const next = !muted; setMuted(next);
    try { sessionStorage.setItem(PREF_KEY, String(next)); } catch { /* Session storage may be unavailable. */ }
    if (next) player.current?.mute(); else player.current?.unMute();
  };
  const togglePlay = () => {
    if (playing) player.current?.pauseVideo();
    else { visible.current = true; if (!preference()) { player.current?.unMute(); setMuted(false); } player.current?.playVideo(); }
  };
    return (
    <aside data-music-control aria-label="Wedding music" className="wedding-music">
      <div ref={host} className="music-audio-host" aria-hidden="true" />
      <div className="music-controls">
        <Music2 className="mx-2 h-4 w-4 text-gold" aria-hidden />
        <Button onClick={togglePlay} disabled={!ready || error} size="icon" className="rounded-full bg-gold-gradient text-primary-foreground" aria-label={playing ? "Pause music" : "Play music"} title={playing ? "Pause music" : "Play music"}>{playing ? <Pause /> : <Play />}</Button>
        <Button onClick={toggleMute} disabled={!ready || error} variant="ghost" size="icon" className="rounded-full text-primary" aria-label={muted ? "Unmute music" : "Mute music"} title={muted ? "Unmute music" : "Mute music"}>{muted ? <VolumeX /> : <Volume2 />}</Button>
      </div>
    </aside>
  );
}
