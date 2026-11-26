import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import prepare_data as pdp


def test_canonical_mapping_covers_31_districts():
    canon, cgwb_map, imd_map = pdp.load_mapping()
    assert len(canon) == 31
    assert cgwb_map["Bangalore"] == "bengaluru-urban"
    assert imd_map["Belgam"] == "belagavi"
    assert "Vijayanagara" not in cgwb_map


def test_trend_insufficient_data_thresholds():
    # Fewer than 12 readings -> insufficient data
    slope, label, n = pdp.compute_well_trend([2005.0, 2006.0, 2007.0], [5.0, 5.5, 6.0])
    assert slope is None
    assert label == "insufficient data"
    assert n == 3

    # Span < 5 years even with 12 readings -> insufficient data
    yrs = [2010.0 + i * 0.25 for i in range(12)]
    vals = [10.0 + i * 0.2 for i in range(12)]
    slope2, label2, _ = pdp.compute_well_trend(yrs, vals)
    assert slope2 is None
    assert label2 == "insufficient data"

    # Valid >= 5 years, >= 60% coverage, rising depth = falling water table
    yrs_ok = [2005.0 + i * 0.25 for i in range(24)]
    vals_ok = [10.0 + i * 0.25 for i in range(24)]
    slope3, label3, n3 = pdp.compute_well_trend(yrs_ok, vals_ok)
    assert slope3 is not None and slope3 > 0.05
    assert label3 == "falling"
    assert n3 == 24


def test_flatline_detection():
    flagged = pdp.detect_flatline_indices([5.1, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 6.2], min_run=6)
    assert flagged == {1, 2, 3, 4, 5, 6}


def test_real_fixture_iso_dates_and_bounds():
    fixture = ROOT / "tests" / "fixtures" / "cgwb_sample.csv"
    assert fixture.exists()
    import pandas as pd
    df = pd.read_csv(fixture)
    ka = df[df["STATE"] == "KA"]
    assert len(ka) >= 3
    for _, row in ka.iterrows():
        assert 11.5 <= float(row["LAT"]) <= 18.5
        assert 74.0 <= float(row["LON"]) <= 78.6
