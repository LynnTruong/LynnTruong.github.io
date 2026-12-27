#!/usr/bin/env python3
"""Check that every link on the choir page opens the right file.

    python3 choir/_check_links.py listing.json [more.json ...]
    python3 choir/_check_links.py listing.json --youtube

listing.json is a list of the files in the Drive folder "St Anthony Choir".
Ask Claude to save it: search Google Drive for everything under that folder
(mp3, mp4, pdf and folders) and keep the answer as a file. Give every page of
a long answer. Keep the listing out of this repository: it holds email
addresses.

The script only reads. It never changes the page or Drive. It compares file
NAMES with the page's labels, so it cannot hear a wrong recording inside a
correctly named file. Exit code: 0 all good, 1 problems found, 2 cannot run.
"""
import argparse
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

PAGE = Path(__file__).with_name("index.html")
CHOIR_FOLDER = "1lJYZJyK7WlDY8ElMy2JdDqx7wrsb2y8O"
FOLDER = "application/vnd.google-apps.folder"
# Files under these folders must not be on the page.
BLOCKED = ("wait for approval", "ready to check", "old versions", "new scores", "lynn only")
# Words that say which part a video is for. "counter melody" is its own part.
PARTS = {
    "all voices": r"all voices", "soprano": r"soprano", "alto": r"alto", "tenor": r"tenor",
    "bass": r"bass", "descant": r"descant", "upper": r"upper voice", "lower": r"lower voice",
    "counter": r"counter melody", "melody": r"(?<!counter )melody",
    "5 verses": r"5 verses", "new order": r"new order",
}


def words(text):
    text = text.lower().replace("'", "").replace("\u2019", "")
    return " ".join(re.findall(r"[a-z0-9]+", text))


def parts(text):
    return {name for name, pattern in PARTS.items() if re.search(rf"\b{pattern}\b", words(text))}


def load_page(path):
    match = re.search(r"const D=(\{.*?\});\s*\nconst ", path.read_text(encoding="utf-8"), re.S)
    if not match:
        raise ValueError(f"cannot find the data (const D=...) in {path}")
    return json.loads(match[1])


def load_listing(paths):
    files, tokens = {}, 0
    for path in paths:
        data = json.loads(Path(path).read_text(encoding="utf-8"))
        tokens += bool(data.get("nextPageToken"))
        files.update((f["id"], f) for f in data["files"])
    if tokens >= len(paths):
        raise ValueError("the listing is not complete: save the next page of results too")
    return files


def folder_problem(file, files):
    """Say why a file's place in Drive is wrong, or return None."""
    parent = file.get("parentId")
    while parent != CHOIR_FOLDER:
        folder = files.get(parent)
        if not folder:
            return "is not inside the St Anthony Choir folder (or the listing has no folders)"
        if any(name in folder["title"].lower() for name in BLOCKED):
            return f'is in "{folder["title"]}"'
        parent = folder.get("parentId")
    return None


def song_file_problem(title, song, label):
    """Compare a file name such as 'Song - 2 Alto follow-along.mp4' with the page."""
    name, _, rest = title.partition(" - ")
    # A bracket after the song name, such as "(Latin and English)", is fine.
    if words(re.sub(r"\(.*?\)", "", name)) != words(song):
        return "is for another song"
    if label is None:
        return None if title.endswith(".mp3") and "piano with melody" in words(rest) else "is not a piano MP3"
    if not title.endswith(".mp4"):
        return "is not a video"
    wanted, found = parts(re.sub(r"^Mix\b", "All voices", label)), parts(rest)
    if not wanted:  # the label is a line of the song, not a voice
        return None if words(label) in words(rest) else "is for another part"
    if wanted == found or (wanted == {"melody"} and not found):
        return None
    return "is for another voice"


def check_drive(data, files):
    """Return (number of links checked, list of problems)."""
    problems, seen = [], {}

    def check(where, file_id, test):
        if file_id in seen:
            problems.append(f"{where}: same file as {seen[file_id]}")
        seen[file_id] = where
        file = files.get(file_id)
        if not file:
            problems.append(f"{where}: file {file_id} not found (deleted, in the bin, or moved out)")
            return
        reasons = [test(file), folder_problem(file, files), "is in the bin" if file.get("trashed") else None]
        problems.extend(f'{where}: "{file["title"]}" {r}' for r in reasons if r)

    for song, info in data["songs"].items():
        if info.get("m"):
            check(f"{song} / Piano MP3", info["m"], lambda f: song_file_problem(f["title"], song, None))
        for label, file_id in info["v"]:
            check(f"{song} / {label}", file_id, lambda f: song_file_problem(f["title"], song, label))

    for day in data["days"]:
        date = day["d"]
        for _, song in day["s"]:
            if song not in data["songs"]:
                problems.append(f"{date}: song '{song}' has no entry in songs")
        if day.get("sheet"):
            check(f"{date} / Song sheet", day["sheet"], lambda f: None
                  if f["title"].startswith(date) and f["title"].endswith("Song Sheet.pdf")
                  else "is not this day's song sheet")
        if day.get("slides"):
            check(f"{date} / Slides", day["slides"], lambda f: None
                  if f["title"].startswith(date) and f["mimeType"] == FOLDER
                  else "is not this day's slides folder")

    for psalm in data["psalms"]:
        for kind, ending in (("score", ".pdf"), ("short", ".mp4"), ("full", " - full version.mp4")):
            def test(f):
                title = f["title"]
                right = (re.search(rf"Psalm {psalm['p']}\b", title) and psalm["n"] in title
                         and title.endswith(ending)
                         and (kind == "full" or "full version" not in title))
                return None if right else f"is not the {kind} file for Psalm {psalm['p']}"
            check(f"{psalm['d']} / Psalm {psalm['p']} {kind}", psalm[kind], test)
    return len(seen), problems


def check_youtube(data):
    """Ask YouTube for each video's title. Return (checked, problems, not checked)."""
    checked, problems, skipped = 0, [], []
    for song, info in data["songs"].items():
        if not info.get("y"):
            continue
        url = "https://www.youtube.com/oembed?" + urllib.parse.urlencode(
            {"format": "json", "url": "https://youtu.be/" + info["y"]})
        try:
            with urllib.request.urlopen(url, timeout=20) as answer:
                title = json.load(answer)["title"]
        except urllib.error.HTTPError as error:
            if error.code in (400, 401, 404):
                checked += 1
                problems.append(f"{song} / YouTube: video {info['y']} is private, deleted or cannot be shown")
            else:
                skipped.append(f"{song} / YouTube: {error}")
            continue
        except OSError as error:
            skipped.append(f"{song} / YouTube: {error}")
            continue
        checked += 1
        if not set(words(song).split()) <= set(words(title).split()):
            problems.append(f'{song} / YouTube: the video is called "{title}"')
    return checked, problems, skipped


def main():
    parser = argparse.ArgumentParser(description="Check the links on the choir page.")
    parser.add_argument("listing", nargs="+", help="saved Drive listing (JSON)")
    parser.add_argument("--page", type=Path, default=PAGE)
    parser.add_argument("--youtube", action="store_true", help="also check the YouTube links (needs internet)")
    args = parser.parse_args()
    try:
        data, files = load_page(args.page), load_listing(args.listing)
    except (OSError, ValueError, KeyError) as error:
        print(f"Cannot run the check: {error}", file=sys.stderr)
        return 2

    count, problems = check_drive(data, files)
    print(f"Drive links checked: {count}")
    skipped = []
    if args.youtube:
        count, more, skipped = check_youtube(data)
        problems += more
        print(f"YouTube links checked: {count}")
    for line in skipped:
        print("NOT CHECKED ", line)
    for line in problems:
        print("PROBLEM ", line)
    if not problems:
        print("No problems found in the links checked.")
    return 1 if problems else 2 if skipped else 0


if __name__ == "__main__":
    sys.exit(main())
