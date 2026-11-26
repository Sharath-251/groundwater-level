import { useEffect, useState } from 'react';
import type { DistrictDetail, DistrictsIndex } from '../types/data';

export function useDistrictsIndex() {
  const [data, setData] = useState<DistrictsIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/data/districts.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: DistrictsIndex) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error };
}

export function useDistrictDetail(slug: string | undefined) {
  const [state, setState] = useState<{
    slug: string | undefined;
    data: DistrictDetail | null;
    error: string | null;
  }>({ slug: undefined, data: null, error: null });

  useEffect(() => {
    if (!slug) return;
    let active = true;
    fetch(`/data/districts/${slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`District dataset not found (${res.status})`);
        return res.json();
      })
      .then((json: DistrictDetail) => {
        if (active) {
          setState({ slug, data: json, error: null });
        }
      })
      .catch((err) => {
        if (active) {
          setState({ slug, data: null, error: err.message });
        }
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const loading = Boolean(slug) && state.slug !== slug;
  return {
    data: state.slug === slug ? state.data : null,
    loading,
    error: state.slug === slug ? state.error : null,
  };
}
