/*
  The voices the API serves (GET /v1/voices): a voice is a language and a number. One card per language, in the
  order the API lists them, with the language's default marked. The table on voices-and-languages.mdx (and its French
  twin) says the same in Markdown: change them together, from the gateway's voice table, never by hand from memory.
  No recordings: the samples the site had were stored under paths that named the speakers, so they were dropped.
*/

export const VOICE_LANGUAGES = [
  { code: "ha", en: "Hausa", fr: "Haoussa", voices: ["female-1", "female-2", "female-3", "male-1", "male-2", "male-3", "male-4", "male-5"], default: "female-1" },
  { code: "dje", en: "Zarma", fr: "Zarma", voices: ["female-1", "female-2", "female-3", "male-1", "male-2", "male-3", "male-4", "male-5"], default: "female-1" },
  { code: "ff", en: "Fulfulde", fr: "Peul", voices: ["female-1", "female-2", "male-1", "male-2", "male-3"], default: "female-1" },
  { code: "kr", en: "Kanuri", fr: "Kanouri", voices: ["female-1", "male-1", "male-2", "male-3", "male-4"], default: "female-1" },
  { code: "tmh", en: "Tamasheq", fr: "Tamasheq", voices: ["female-1", "female-2", "female-3", "male-1", "male-2", "male-3", "male-4"], default: "female-1" },
  { code: "fr", en: "French", fr: "Français", voices: ["male-1"], default: "male-1" },
];

const LABELS = {
  en: { default: "default", count: (n) => (n === 1 ? "1 voice" : `${n} voices`) },
  fr: { default: "par défaut", count: (n) => (n === 1 ? "1 voix" : `${n} voix`) },
};

export const VoiceGallery = ({ lang = "en" }) => {
  const L = LABELS[lang] || LABELS.en;
  return (
    <div className="namu-voice-grid not-prose">
      {VOICE_LANGUAGES.map((l) => (
        <div key={l.code} className="namu-voice">
          <div className="namu-voice-meta">
            <span className="namu-voice-name">{l[lang] || l.en}</span>
            <code className="namu-voice-id">"language": "{l.code}" · {L.count(l.voices.length)}</code>
          </div>
          <div className="namu-voice-langs">
            {l.voices.map((v) => (
              <span key={v} className={v === l.default ? "namu-chip" : "namu-chip namu-chip--quiet"}>
                <code>{v}</code>
                {v === l.default && <span>{L.default}</span>}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
