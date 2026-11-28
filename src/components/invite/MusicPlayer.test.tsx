import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MusicPlayer } from "./MusicPlayer";

const controls = { playVideo: vi.fn(), pauseVideo: vi.fn(), mute: vi.fn(), unMute: vi.fn(), setVolume: vi.fn(), destroy: vi.fn(), seekTo: vi.fn() };
type Options = { videoId: string; playerVars: Record<string, string | number>; events: { onReady: (event: { target: typeof controls }) => void; onStateChange: (event: { data: number }) => void; onError: () => void } };
let options: Options | undefined;
class FakePlayer {
  constructor(_element: HTMLElement, value: Options) { options = value; value.events.onReady({ target: controls }); return controls; }
  playVideo = controls.playVideo;
  pauseVideo = controls.pauseVideo;
  mute = controls.mute;
  unMute = controls.unMute;
  setVolume = controls.setVolume;
  destroy = controls.destroy;
  seekTo = controls.seekTo;
}
beforeEach(() => { vi.clearAllMocks(); sessionStorage.clear(); options = undefined; window.YT = { Player: FakePlayer }; });
afterEach(() => { cleanup(); delete window.YT; });
describe("Wedding song", () => {
  it("uses the exact requested YouTube song", () => { render(<MusicPlayer />); expect(options?.videoId).toBe("Pr__QtBWnb8"); });
  it("attempts playback immediately without opening the invitation", () => { render(<MusicPlayer />); expect(options?.playerVars['autoplay']).toBe(1); expect(controls.playVideo).toHaveBeenCalledOnce(); });
  it("skips the silent intro and starts the song at 10 seconds", () => { render(<MusicPlayer />); expect(options?.playerVars['start']).toBe(10); });
  it("loops back to 10 seconds when the song ends", () => { render(<MusicPlayer />); controls.playVideo.mockClear(); options?.events.onStateChange({ data: 0 }); expect(controls.seekTo).toHaveBeenCalledWith(10, true); expect(controls.playVideo).toHaveBeenCalledOnce(); });
  it("starts muted and enables sound on the first page interaction", () => { render(<MusicPlayer />); expect(controls.mute).toHaveBeenCalledOnce(); fireEvent.click(document.body); expect(controls.unMute).toHaveBeenCalledOnce(); });
  it("honors a saved session mute preference on first interaction", () => { sessionStorage.setItem("wedding-music-muted", "true"); render(<MusicPlayer />); fireEvent.click(document.body); expect(controls.mute).toHaveBeenCalledOnce(); expect(controls.unMute).not.toHaveBeenCalled(); });
  it("saves the visitor's mute preference for the session", () => { render(<MusicPlayer />); fireEvent.click(screen.getByRole("button", { name: "Unmute music" })); expect(sessionStorage.getItem("wedding-music-muted")).toBe("false"); fireEvent.click(screen.getByRole("button", { name: "Mute music" })); expect(sessionStorage.getItem("wedding-music-muted")).toBe("true"); });
  it("shows no video card, only music controls", () => { render(<MusicPlayer />); expect(screen.queryByRole("button", { name: /close/i })).toBeNull(); expect(screen.queryByRole("button", { name: "Play music" }) ?? screen.queryByRole("button", { name: "Pause music" })).toBeTruthy(); });
});
