import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { useAnimeDetail } from "@/hooks/useAnimeDetail";

import { Spinner } from "@/components/ui/spinner";
import type { genres, producers } from "@/type";
const Detail = () => {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error } = useAnimeDetail(id!);

  useEffect(() => {
    if (data?.title) {
      document.title = `${data.title} | Anime Detail`;
    } else {
      document.title = "Anime Detail";
    }
  }, [data?.title]);

  if (loading)
    return (
      <div className="flex justify-center items-center gap-2">
        {" "}
        <Spinner />
        Loading...
      </div>
    );
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>No data found</div>;

  return (
    <div className="p-4 h-svh flex flex-col justify-start gap-4">
      <h1 className="text-left">{data.title}</h1>
      {data.trailer?.embed_url && (
        <div className="w-full aspect-video rounded-xl overflow-hidden">
          <iframe
            src={data.trailer.embed_url}
            title="Anime Trailer"
            className="w-full h-full"
            allow="clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen></iframe>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-3">
          {data.images?.webp?.large_image_url && (
            <img
              className="rounded-xl"
              src={data.images.webp.large_image_url}
              alt={data.title}
            />
          )}
        </div>
        <div className="md:col-span-9">
          <h3 className="text-left text-black text-2xl font-semibold">Synopsis</h3>
          <p className="text-justify mt-3 text-base">{data.synopsis}</p>
          <div className="flex-col text-left mt-2 text-gray-400">
            <p className="font-normal text-xs">
              Genres :{" "}
              {data.genres.map((genre: genres) => genre.name).join(", ") ?? "-"}
            </p>
            <p className="font-normal text-xs">
              Producers :{" "}
              {data.producers
                .map((producer: producers) => producer.name)
                .join(", ") ?? "-"}
            </p>
            <p className="font-normal text-xs">Rating: {data.rating ?? "-"}</p>
            <p className="font-normal text-xs">Score: {data.score ?? "-"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;