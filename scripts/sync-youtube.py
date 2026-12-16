"""Weekly, keyless YouTube sync. Public metadata only; no model calls."""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import re
import unicodedata
from urllib.request import urlopen
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

CHANNEL = "UC2C_SA1vyrYRyh3TDmKljuw"
BASE = "https://www.youtube.com"
NS = {"a": "http://www.w3.org/2005/Atom", "y": "http://www.youtube.com/xml/schemas/2015",
      "m": "http://search.yahoo.com/mrss/"}
ID = r"[A-Za-z0-9_-]{11}"
SRC = Path("src/data/content.ts")
CUTOFF = dt.datetime(2026, 12, 12, tzinfo=dt.timezone.utc)
EPISODES = "export const latestEpisodeContent = {"
SHORTS = "export const youtubeShortsInput: { videoId: string; guestIds: number[] }[] = ["


def get(path):
    with urlopen(BASE + path, timeout=25) as response:
        if urlsplit(response.geturl()).hostname != "www.youtube.com":
            raise ValueError("Unexpected YouTube redirect")
        raw = response.read(6_000_001)
        if len(raw) > 6_000_000:
            raise ValueError("Unexpected response size")
        return raw.decode("utf-8")


def read_feed(raw):
    feed = ET.fromstring(raw)
    expected = {CHANNEL, CHANNEL[2:]}
    if feed.findtext("y:channelId", namespaces=NS) not in expected:
        raise ValueError("Wrong channel in RSS")
    result = {}
    for entry in feed.findall("a:entry", NS):
        vid = entry.findtext("y:videoId", "", NS)
        if not re.fullmatch(ID, vid):
            raise ValueError("Invalid video ID")
        result[vid] = (
            entry.findtext("a:title", "", NS),
            entry.findtext("m:group/m:description", "", NS),
            dt.datetime.fromisoformat(entry.findtext("a:published", "", NS)),
        )
    if not result:
        raise ValueError("Unexpected empty YouTube feed")
    return result


def walk(data, key):
    if isinstance(data, dict):
        if key in data:
            yield data[key]
        for child in data.values():
            yield from walk(child, key)
    elif isinstance(data, list):
        for child in data:
            yield from walk(child, key)


def extract_ids(html, shorts):
    marker = re.search(r"\b(?:var\s+)?ytInitialData\s*=\s*(?=\{)", html)
    if not marker:
        raise ValueError("YouTube channel tab unavailable or changed")
    data = json.JSONDecoder().raw_decode(html[marker.end():])[0]
    tabs = [tab for tab in walk(data, "tabRenderer") if tab.get("selected")]
    if len(tabs) != 1:
        raise ValueError("Could not identify selected YouTube tab")
    tab = tabs[0]
    suffix = "/shorts" if shorts else "/videos"
    path = tab.get("endpoint", {}).get("commandMetadata", {}).get("webCommandMetadata", {}).get("url", "")
    if not path.rstrip("/").endswith(suffix):
        raise ValueError("Unexpected YouTube tab")
    content = tab.get("content", {})
    if shorts:
        ids = {v.get("videoId", "") for v in walk(content, "reelWatchEndpoint")}
    else:
        ids = {v.get("contentId", "") for v in walk(content, "lockupViewModel")
               if v.get("contentType") == "LOCKUP_CONTENT_TYPE_VIDEO"}
        ids.update(v.get("videoId", "") for v in walk(content, "videoRenderer"))
    result = {vid for vid in ids if re.fullmatch(ID, vid)}
    if not result:
        raise ValueError("Could not identify latest channel uploads on " + suffix)
    return result


def normalized(text):
    text = unicodedata.normalize("NFKD", text.casefold()).replace("ى", "ي")
    return " ".join(re.sub(r"[\W_]+", " ", "".join(
        ch for ch in text if unicodedata.category(ch) != "Mn" and ch != "ـ"
    )).split())


def video_urls(text):
    return set(re.findall(r"https?://(?:www\.)?(?:youtu\.be/|youtube\.com/(?:watch\?v=|shorts/))(" + ID + r")(?![\w-])", text))


def guests(src):
    marker = "export const guestsInput: GuestInput[] = ["
    if src.count(marker) != 1:
        raise ValueError("Guest schema changed")
    start = src.index(marker)
    blocks = list(re.finditer(
        r"(?ms)^ +\{\n +id: (\d+),\n +name: ([\"'])([^\n]+?)\2,\n.*?^ +episodes: \[([^\]]*)\]", src[start:]
    ))
    mapping = {}
    for m in blocks:
        label = re.sub(r"^\s*(?:(?:د|أ|م)\.\s*|(?:الدكتور|الدكتورة|الأستاذ|البروفيسور|الشيخ)\s+)+", "", m[3])
        name = normalized(label)
        if len(name.split()) < 2:
            continue
        vid_ids = video_urls(m[4])
        for ref in re.findall(r"latestEpisodeContent\.(\w+)\.youtubeUrl", m[4]):
            old = re.search(r"(?m)^  " + re.escape(ref) + r": \{\n    youtubeUrl: ([^\n]+)", src[:start])
            if old:
                vid_ids.update(video_urls(old[1]))
        mapping[int(m[1])] = (name, start + m.start(4), vid_ids)
    if len(mapping) < 10:
        raise ValueError("Guest records did not parse")
    return mapping


def explicit_guest(title, description, mapping, short):
    # An exact, whole guest name in explicit hosting cues or guest hashtags.
    # A passing name in the body is not evidence.
    cue = r"(?:مع|نستضيف|يستضيف|ضيفنا|ضيف|ضيفة|الضيف|الضيفة|with|guest)"
    labels = r"(?:(?:د|الدكتور|الدكتوره|الدكتورة|ا|الاستاذ|الاستاذه|الشيخ|البروفيسور|dr|prof) )*"
    matches = set()
    named = normalized(title + "\n" + description)
    for num, (name, _, _) in mapping.items():
        target = re.escape(name)
        if re.search(r"(?<!\w)" + cue + r" " + labels + target + r"(?!\w)", named):
            matches.add(num)
        if any(normalized(tag) == name for tag in re.findall(r"#([\w\u064b-\u065f]+)", title + " " + description)):
            matches.add(num)
        if any(re.fullmatch(labels + target, normalized(part)) for part in title.split("|")[1:]):
            matches.add(num)
    # Only use a linked existing full episode when its guest is unambiguous.
    if short:
        linked = video_urls(description)
        matches.update(n for n, (_, _, vids) in mapping.items() if vids & linked)
    return next(iter(matches)) if len(matches) == 1 else None


def apply(src, rows, shorts, videos, now):
    if src.count(EPISODES) != 1 or src.count(SHORTS) != 1:
        raise ValueError("Content schema changed")
    mapping = guests(src)
    known = video_urls(src) | set(re.findall(r"videoId:\s*['\"](" + ID + r")['\"]", src))
    updates = {}
    summary = []
    for vid, (title, description, published) in sorted(rows.items(), key=lambda e: e[1][2], reverse=True):
        if vid in known or published < max(CUTOFF, now - dt.timedelta(days=14)) or published > now:
            continue
        url = f"https://youtu.be/{vid}"
        short = vid in shorts and vid not in videos
        full = vid in videos and vid not in shorts
        if not (short or full):
            summary.append(("Review: could not confirm Shorts vs Videos", url))
            continue
        guest = explicit_guest(title, description, mapping, short)
        # For full videos, confirm this is a podcast upload, not a trailer.
        if guest is None or (full and (not title or not re.search(r"\bبودكاست\b", normalized(title + " " + description)))):
            summary.append(("Review: guest or episode not explicit", url))
            continue
        if short:
            pos = src.index(SHORTS) + len(SHORTS)
            updates[pos] = updates.get(pos, "") + f"\n  {{ videoId: '{vid}', guestIds: [{guest}] }},"
        else:
            key = "youtube_" + vid.replace("-", "_")
            if re.search(r"\b" + re.escape(key) + r"\b", src):
                key = "youtube_" + vid.encode().hex()
            if re.search(r"\b" + re.escape(key) + r"\b", src):
                raise ValueError("Duplicate episode entry key")
            pos = src.index(EPISODES) + len(EPISODES)
            clean = re.split(r"\n\s*(?:تابعوا|Website:|Facebook:|Instagram:)", description, maxsplit=1)[0].strip()
            fmt = lambda s: json.dumps(s, ensure_ascii=True).replace("<", "\\u003c")
            entry = f"\n  {key}: {{ youtubeUrl: '{url}', title: {fmt(title[:250])}, description: {fmt(clean[:900])} }},"
            updates[pos] = updates.get(pos, "") + entry
            ep = mapping[guest][1]
            updates[ep] = updates.get(ep, "") + f"\n      latestEpisodeContent.{key}.youtubeUrl,"
        summary.append(("Add Short" if short else "Add episode", url))
    for pos, extra in sorted(updates.items(), reverse=True):
        src = src[:pos] + extra + src[pos:]
    return src, summary


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    src = SRC.read_text()
    now = dt.datetime.now(dt.timezone.utc)
    rows = read_feed(get("/feeds/videos.xml?channel_id=" + CHANNEL))
    known = video_urls(src) | set(re.findall(r"videoId:\s*['\"](" + ID + r")['\"]", src))
    candidates = {i: r for i, r in rows.items() if i not in known and max(CUTOFF, now - dt.timedelta(days=14)) <= r[2] <= now}
    if candidates:
        new, summary = apply(src, candidates, extract_ids(get("/@" + "7analaan/shorts"), True),
                             extract_ids(get("/@" + "7analaan/videos"), False), now)
    else:
        new, summary = src, []
    report = ["# YouTube weekly sync", "", "Mode: " + ("apply" if args.apply else "read-only preview"), "",
              *(f"- {status}: {url}" for status, url in summary)]
    if not summary:
        report.append("No new candidate uploads in the feed.")
    body = "\n".join(report) + "\n"
    print(body)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as out:
            out.write(body)
    if args.apply and new != src:
        SRC.write_text(new)


if __name__ == "__main__":
    main()
