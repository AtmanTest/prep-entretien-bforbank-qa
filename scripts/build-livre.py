#!/usr/bin/env python3
"""Assemble le livre audio : chapitres + fichier complet.

Prérequis :
  - les narrations synthétisées (WAV) dans le dossier passé en --wav-dir
  - assets/d-livre.js (manifeste, écrit par scripts/audio-livre.mjs)
Effets :
  - convertit les narrations en MP3 dans assets/audio/livre/
  - écrit un MP3 par chapitre (assets/audio/livre/NN-*.mp3)
  - écrit le fichier complet (dossier-entretien-bforbank-audio-complet.mp3)
  - met à jour assets/d-livre.js avec la durée de chaque chapitre et le total
"""
import json, os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FFMPEG_CANDIDATES = [
    shutil.which("ffmpeg"),
    "/Applications/Hermes Agent.app/Contents/Resources/agent-payload/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg",
]
FFMPEG = next((f for f in FFMPEG_CANDIDATES if f and os.path.exists(f)), None)
if not FFMPEG:
    sys.exit("ffmpeg introuvable")

MP3OPTS = ["-codec:a", "libmp3lame", "-b:a", "64k", "-ar", "24000", "-ac", "1"]


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit("échec : " + " ".join(cmd) + "\n" + r.stderr[-800:])
    return r


def duration(path):
    out = subprocess.run(["afinfo", path], capture_output=True, text=True).stdout
    m = re.search(r"estimated duration: ([\d.]+)", out)
    return float(m.group(1)) if m else 0.0


def silence(path, secs):
    run([FFMPEG, "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"anullsrc=r=24000:cl=mono",
         "-t", str(secs), *MP3OPTS, path])


def concat(parts, gap_mp3, out):
    with tempfile.TemporaryDirectory() as td:
        lst = os.path.join(td, "list.txt")
        with open(lst, "w") as f:
            for i, p in enumerate(parts):
                f.write("file '%s'\n" % os.path.abspath(p))
                if i < len(parts) - 1:
                    f.write("file '%s'\n" % os.path.abspath(gap_mp3))
        run([FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, *MP3OPTS, out])


def main():
    wav_dir = sys.argv[1] if len(sys.argv) > 1 else tempfile.gettempdir()
    livre_dir = os.path.join(ROOT, "assets", "audio", "livre")
    os.makedirs(livre_dir, exist_ok=True)

    # 1. narrations : WAV -> MP3
    for name in os.listdir(wav_dir):
        if not name.endswith(".wav"):
            continue
        base = name[:-4]
        src = os.path.join(wav_dir, name)
        dst = os.path.join(livre_dir, base + ".mp3")
        run([FFMPEG, "-y", "-loglevel", "error", "-i", src, *MP3OPTS, dst])

    # 2. silences
    sil_gap = os.path.join(livre_dir, "_sil_700.mp3")
    sil_big = os.path.join(livre_dir, "_sil_1600.mp3")
    silence(sil_gap, 0.7)
    silence(sil_big, 1.6)

    # 3. manifeste
    raw = open(os.path.join(ROOT, "assets", "d-livre.js"), encoding="utf-8").read()
    manifest = json.loads(raw[raw.index("{"): raw.rindex("}") + 1])

    chapters_meta = []
    chapter_files = []
    for ch in manifest["chapters"]:
        parts = [os.path.join(ROOT, p) for p in ch["parts"]]
        missing = [p for p in parts if not os.path.exists(p)]
        if missing:
            sys.exit("partie manquante pour %s : %s" % (ch["id"], ", ".join(missing)))
        out = os.path.join(ROOT, ch["file"])
        if len(parts) == 1:
            shutil.copyfile(parts[0], out)
        else:
            concat(parts, sil_gap, out)
        dur = duration(out)
        chapters_meta.append({**ch, "dur": round(dur), "size": os.path.getsize(out)})
        chapter_files.append(out)
        print("chapitre %s  %s  %d:%02d  %.1f Mo" % (ch["num"], ch["title"][:48], int(dur // 60), int(dur % 60), os.path.getsize(out) / 1e6))

    # 4. fichier complet
    full = os.path.join(ROOT, "dossier-entretien-bforbank-audio-complet.mp3")
    concat(chapter_files, sil_big, full)
    full_dur = duration(full)
    print("COMPLET  %d:%02d  %.1f Mo" % (int(full_dur // 60), int(full_dur % 60), os.path.getsize(full) / 1e6))

    # 5. manifeste enrichi
    manifest["chapters"] = chapters_meta
    manifest["full"] = {
        "file": "dossier-entretien-bforbank-audio-complet.mp3",
        "dur": round(full_dur),
        "size": os.path.getsize(full),
    }
    with open(os.path.join(ROOT, "assets", "d-livre.js"), "w", encoding="utf-8") as f:
        f.write("window.LIVRE = " + json.dumps(manifest, ensure_ascii=False, indent=1) + ";\n")
    for p in (sil_gap, sil_big):
        os.remove(p)
    print("ok — %d chapitres, total %d:%02d" % (len(chapters_meta), int(full_dur // 60), int(full_dur % 60)))


if __name__ == "__main__":
    main()
