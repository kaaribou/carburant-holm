"""Enseignes : regroupe les variantes d'un même réseau (« Total Access », « TotalEnergies »…) (#18)."""
from __future__ import annotations

import re
import unicodedata

UNBRANDED = "_none"   # stations sans enseigne identifiée

# clé -> (libellé, motifs reconnus dans l'enseigne OSM, déjà « pliée » : minuscules sans accents)
FAMILIES: dict[str, tuple[str, tuple[str, ...]]] = {
    "totalenergies": ("TotalEnergies", ("totalenergies", "total access", "total", "elf", "elan")),
    "leclerc": ("E.Leclerc", ("leclerc",)),
    "intermarche": ("Intermarché", ("intermarche", "les mousquetaires")),
    "systeme_u": ("Système U", ("systeme u", "super u", "hyper u", "u express", "station u", "magasins u", "coop u")),
    "carrefour": ("Carrefour", ("carrefour",)),
    "auchan": ("Auchan", ("auchan",)),
    "casino": ("Casino", ("casino", "geant")),
    "esso": ("Esso", ("esso",)),
    "bp": ("BP", ("bp",)),
    "shell": ("Shell", ("shell",)),
    "avia": ("Avia", ("avia",)),
    "agip": ("Eni / Agip", ("agip", "eni")),
    "dyneff": ("Dyneff", ("dyneff",)),
    "cora": ("Cora", ("cora",)),
    "match": ("Supermarchés Match", ("match",)),
    "lidl": ("Lidl", ("lidl",)),
    "netto": ("Netto", ("netto",)),
    "ad": ("AD", ("ad",)),
    "vito": ("Vito", ("vito",)),
    "alvea": ("Alvéa", ("alvea",)),
}


def fold(text: str | None) -> str:
    """Minuscules, sans accents ni ponctuation."""
    t = unicodedata.normalize("NFKD", str(text or "")).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def brand_key(brand: str | None) -> str:
    """Clé stable d'une enseigne ; `UNBRANDED` si inconnue."""
    t = fold(brand)
    if not t:
        return UNBRANDED
    padded = f" {t} "
    for key, (_label, pats) in FAMILIES.items():
        if any(f" {p} " in padded for p in pats):
            return key
    return t.replace(" ", "_")


def brand_label(brand: str | None) -> str:
    """Libellé affiché de l'enseigne (celui du réseau, sinon l'enseigne telle quelle)."""
    key = brand_key(brand)
    if key in FAMILIES:
        return FAMILIES[key][0]
    return (brand or "").strip()


def known_options() -> list[tuple[str, str]]:
    """Réseaux connus (clé, libellé), pour proposer une enseigne absente du secteur actuel."""
    return [(k, v[0]) for k, v in FAMILIES.items()]
