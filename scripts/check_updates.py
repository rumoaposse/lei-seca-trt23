#!/usr/bin/env python3
"""
Radar Diário Oficial — Lei Seca TRT 23 (TJAA + AJAJ)
Consulta EXCLUSIVAMENTE portais oficiais (.gov.br e .jus.br):
Planalto, TST, TRT-23, STF e STJ. Zero fontes de terceiros.
"""

import datetime
import hashlib
import json
import os
import re
import ssl
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UPDATES_PATH = ROOT / "data" / "updates.json"
STATE_PATH = ROOT / "data" / "updates_state.json"

ALLOWED_DOMAINS = (
    "planalto.gov.br",
    "tst.jus.br",
    "trt23.jus.br",
    "stf.jus.br",
    "stj.jus.br",
)

HEADERS = {
    "User-Agent": "LeiSecaTRT23-OfficialRadar/1.0 (+https://github.com)",
    "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "pt-BR,pt;q=0.9",
}


def is_official_url(url: str) -> bool:
    return any(domain in url.lower() for domain in ALLOWED_DOMAINS)


def normalize_html_for_hash(raw_bytes: bytes) -> tuple[str, str]:
    try:
        text = raw_bytes.decode("utf-8", errors="ignore")
    except Exception:
        text = raw_bytes.decode("latin-1", errors="ignore")

    # Remove scripts, styles, comments e tokens dinâmicos para evitar falsos positivos
    cleaned = re.sub(r"(?is)<script.*?>.*?</script>", " ", text)
    cleaned = re.sub(r"(?is)<style.*?>.*?</style>", " ", cleaned)
    cleaned = re.sub(r"(?is)<!--.*?-->", " ", cleaned)
    cleaned = re.sub(r"(?is)<[^>]+>", " ", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    digest = hashlib.sha256(cleaned.encode("utf-8", errors="ignore")).hexdigest()
    return digest, cleaned


def extract_recent_citations(cleaned_text: str) -> list[str]:
    patterns = [
        r"Emenda Constitucional n[º°o]?\s*\d{3}(?:,\s*de\s*202[4-9])?",
        r"Lei(?:\s+Complementar)?\s+n[º°o]?\s*1[45]\.\d{3}(?:,\s*de\s*202[4-9])?",
        r"Resolu[çc][ãa]o\s+n[º°o]?\s*\d+(?:/202[4-9])?",
        r"S[úu]mula(?:\s+Vinculante)?\s+n[º°o]?\s*\d+",
    ]
    found = []
    for pat in patterns:
        for match in re.findall(pat, cleaned_text, flags=re.IGNORECASE):
            val = re.sub(r"\s+", " ", match).strip()
            if val not in found:
                found.append(val)
    return found[-5:]


def fetch_source(url: str) -> dict:
    if not is_official_url(url):
        return {"status": "blocked_non_official"}

    ctx = ssl.create_default_context()
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=25, context=ctx) as resp:
            raw = resp.read()
            digest, cleaned = normalize_html_for_hash(raw)
            return {
                "status": "ok",
                "hash": digest,
                "lastModified": resp.headers.get("Last-Modified", ""),
                "etag": resp.headers.get("ETag", ""),
                "citations": extract_recent_citations(cleaned),
            }
    except (urllib.error.URLError, TimeoutError, Exception) as exc:
        return {"status": "unreachable", "error": str(exc)[:140]}


def main() -> None:
    if not UPDATES_PATH.exists():
        raise FileNotFoundError(f"Arquivo base não encontrado: {UPDATES_PATH}")

    updates = json.loads(UPDATES_PATH.read_text(encoding="utf-8"))
    prev_state = {}
    if STATE_PATH.exists():
        try:
            prev_state = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except Exception:
            prev_state = {}

    now_brt = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3)))
    today_iso = now_brt.strftime("%Y-%m-%d")
    new_state = dict(prev_state)
    alerts = updates.get("alerts", [])

    # Limpa marcação isNew de alertas com mais de 7 dias
    for alert in alerts:
        try:
            adate = datetime.date.fromisoformat(alert.get("date", "2020-01-01"))
            alert["isNew"] = (now_brt.date() - adate).days <= 7
        except Exception:
            alert["isNew"] = False

    for src in updates.get("monitoredSources", []):
        sid = src["id"]
        url = src["url"]
        result = fetch_source(url)
        src["status"] = result["status"]
        src["changed"] = False

        if result["status"] != "ok":
            continue

        old = prev_state.get(sid)
        new_hash = result["hash"]
        new_cits = result.get("citations", [])

        if old and old.get("hash") and old["hash"] != new_hash:
            src["changed"] = True
            old_cits = set(old.get("citations", []))
            added_cits = [c for c in new_cits if c not in old_cits]
            detail = (
                f"Novas referências detectadas na página oficial: {', '.join(added_cits)}."
                if added_cits
                else "Alteração detectada no conteúdo da página oficial. Clique abaixo para conferir a redação vigente."
            )
            alerts.insert(
                0,
                {
                    "date": today_iso,
                    "type": "Legislação" if src["category"] == "Legislação" else "Jurisprudência",
                    "sourceName": f"{src['name']} — Atualização detectada",
                    "summary": detail,
                    "url": url,
                    "isNew": True,
                },
            )

        new_state[sid] = {
            "hash": new_hash,
            "lastModified": result.get("lastModified", ""),
            "etag": result.get("etag", ""),
            "citations": new_cits,
            "checkedAt": now_brt.isoformat(timespec="seconds"),
        }

    # Mantém até os 40 alertas mais recentes
    updates["alerts"] = alerts[:40]
    updates["lastCheckedAt"] = now_brt.isoformat(timespec="seconds")

    UPDATES_PATH.write_text(json.dumps(updates, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    STATE_PATH.write_text(json.dumps(new_state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Radar oficial concluído em {updates['lastCheckedAt']} ({len(updates['monitoredSources'])} fontes).")


if __name__ == "__main__":
    main()
