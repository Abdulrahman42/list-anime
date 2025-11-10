import { useEffect, useState } from "react";
import axios from "axios";
import type { AnimeType } from "@/type";

export function useAnimeDetail(id: string) {
  const [data, setData] = useState<AnimeType>({} as AnimeType);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    const fetchDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(`https://api.jikan.moe/v4/anime/${id}`, {
          signal: controller.signal,
        });
        setData(res.data.data);
      } catch (error: any) {
        setError(error || "Failed to fetch anime");
      } finally {
        setError(null);
        setLoading(false);
      }
    };

    fetchDetail();
    return () => controller.abort();
  }, [id]);

  return { data, loading, error };
}