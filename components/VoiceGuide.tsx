/**
 * VoiceGuide — optional Hindi voice explanation on a deal page.
 * Only deals listed in VOICE_GUIDES get a player; every other deal
 * page renders nothing. Audio is hosted on Google Drive (public
 * "anyone with the link" file) and streamed with a native player,
 * so a visitor just taps play and hears the full claim method.
 */
const VOICE_GUIDES: Record<string, { src: string; label: string }> = {
  "mlh-x-spacexai-1-month-x-premium-grok-free-via-mlh-global-hack-week-full-claim-m-mxa5hcqq": {
    src: "https://drive.google.com/uc?export=download&id=1xHDFXDPccqBrhAnunKwgLDh9yL8xKcHG",
    label:
      "Voice me suno — pura method (Hindi, 4 min): MLH se X Premium + Grok free kaise claim karein, step by step",
  },
};

export default function VoiceGuide({ dealId }: { dealId: string }) {
  const guide = VOICE_GUIDES[dealId];
  if (!guide) return null;
  return (
    <section className="mt-8 rounded-lg border border-slate-200 bg-white p-5">
      <h2 className="text-base font-semibold text-slate-900">🎧 Voice Guide — Method Sun Kar Samjho</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{guide.label}</p>
      <audio controls preload="none" src={guide.src} className="mt-3 w-full">
        Your browser does not support audio playback.
      </audio>
    </section>
  );
}
