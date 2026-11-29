"""Filtre par enseigne (#18)."""
from datetime import datetime, timezone

from custom_components.carburant_holm.brands import UNBRANDED, brand_key, brand_label
from custom_components.carburant_holm.config_flow import brand_options
from custom_components.carburant_holm.coordinator import compute_stats

NOW = datetime(2026, 11, 29, 12, tzinfo=timezone.utc)


def test_variantes_regroupees():
    assert brand_key("Total Access") == brand_key("TotalEnergies") == brand_key("TOTAL") == "totalenergies"
    assert brand_key("E.Leclerc") == brand_key("Leclerc") == "leclerc"
    assert brand_key("Intermarché Super") == brand_key("Intermarche") == "intermarche"
    assert brand_key("Super U") == brand_key("Hyper U") == brand_key("Système U") == "systeme_u"
    assert brand_key("Carrefour Market") == "carrefour"
    assert brand_key("") == brand_key(None) == UNBRANDED
    assert brand_key("Station Dupont") == "station_dupont"   # enseigne inconnue : gardée telle quelle
    assert brand_key("Badaud") != "ad"   # « ad » ne doit pas matcher l'intérieur d'un mot
    assert brand_label("total access") == "TotalEnergies" and brand_label("Garage Martin") == "Garage Martin"


def st(i, brand, price, dist=1.0):
    return {"id": i, "brand": brand, "brand_key": brand_key(brand), "distance": dist, "in_zone": True,
            "fuels": {"gazole": {"price": price, "updated": "2026-11-29T08:00:00+01:00"}}}


STATIONS = {s["id"]: s for s in [st("1", "Total Access", 1.65), st("2", "E.Leclerc", 1.70), st("3", "Avia", 1.60), st("4", "", 1.55)]}


def test_sans_filtre():
    s = compute_stats(STATIONS, ["gazole"], 7, NOW)["gazole"]
    assert s["best"] == "4" and s["count"] == 4


def test_filtre_enseignes():
    s = compute_stats(STATIONS, ["gazole"], 7, NOW, ["totalenergies", "leclerc"], True)["gazole"]
    assert s["ranking"] == ["4", "1", "2"]   # la station sans enseigne reste incluse
    s = compute_stats(STATIONS, ["gazole"], 7, NOW, ["totalenergies", "leclerc"], False)["gazole"]
    assert s["ranking"] == ["1", "2"] and s["best_price"] == 1.65 and s["average"] == 1.675


def test_options_assistant():
    opts = brand_options(list(STATIONS.values()) + [st("5", "Total", 1.7)], ["garage_martin"])
    vals = [o["value"] for o in opts]
    assert vals[0] == "totalenergies" and opts[0]["label"] == "TotalEnergies (2)"
    assert "shell" in vals and "garage_martin" in vals and UNBRANDED not in vals
    assert len(vals) == len(set(vals))
