import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { AnimeType, genres, producers } from "@/type";

type AnimeProps = {
  data: AnimeType;
};
const AnimeCard = ({ data }: AnimeProps) => {
  return (
    <Card className="cursor-pointer">
      <CardHeader>
        <Tooltip>
          <TooltipTrigger asChild>
            <CardTitle className="text-left text-2xl truncate">
              {data.title}
            </CardTitle>
          </TooltipTrigger>
          <TooltipContent>
            <p>{data.title}</p>
          </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent>
        <img
          className="h-60"
          src={data.images.webp.image_url}
          alt={data.title}
        />
        <CardDescription className="text-justify truncate mt-2 text-base font-normal text-black">
          {data.synopsis}
        </CardDescription>
      </CardContent>
      <CardFooter>
        <div className="flex-col text-left text-gray-400">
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
      </CardFooter>
    </Card>
  );
};

export default AnimeCard;