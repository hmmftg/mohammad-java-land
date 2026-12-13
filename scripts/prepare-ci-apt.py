#!/usr/bin/env python3
"""Remove only the unused Microsoft Ubuntu 24.04 prod APT source on CI."""
import re
from pathlib import Path

TARGET = "https://packages.microsoft.com/ubuntu/24.04/prod"


def is_target(uri):
    return uri.rstrip("/") == TARGET


def filter_list(text):
    result = []
    for line in text.splitlines(keepends=True):
        match = re.match(r"^\s*deb(?:-src)?\s+(?:\[[^\]]*\]\s+)?(\S+)", line)
        result.append("# Disabled for Playwright CI: " + line if match and is_target(match[1]) else line)
    return "".join(result)


def filter_sources(text):
    # Deb822 stanzas are separated by blank lines. Preserve other repositories,
    # including other URIs within a mixed stanza, and their signing settings.
    parts = re.split(r"(\n[ \t]*\n(?:[ \t]*\n)*)", text)
    for i in range(0, len(parts), 2):
        stanza = parts[i]
        match = re.search(r"(?im)^URIs:[^\n]*(?:\n[ \t][^\n]*)*", stanza)
        if not match:
            continue
        uris = match[0].split(":", 1)[1].split()
        remaining = [uri for uri in uris if not is_target(uri)]
        if len(remaining) == len(uris):
            continue
        if remaining:
            parts[i] = stanza[:match.start()] + "URIs: " + " ".join(remaining) + stanza[match.end():]
        else:
            parts[i] = "\n".join("# Disabled for Playwright CI: " + line for line in stanza.splitlines())
    return "".join(parts)


def prepare(root=Path("/etc/apt")):
    files = [root / "sources.list", *sorted((root / "sources.list.d").glob("*.list")),
             *sorted((root / "sources.list.d").glob("*.sources"))]
    for file in files:
        if not file.is_file():
            continue
        original = file.read_text()
        updated = (filter_sources if file.suffix == ".sources" else filter_list)(original)
        if updated != original:
            file.write_text(updated)
            print(f"Disabled unused Microsoft Ubuntu prod source in {file}", flush=True)


if __name__ == "__main__":
    prepare()
