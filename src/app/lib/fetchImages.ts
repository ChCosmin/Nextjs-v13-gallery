import type { ImagesResults } from "../models/Images";
import { ImagesSchemaWithPhotos } from "../models/Images";
import env from "./env";

export default async function fetchImages(url:string): Promise<ImagesResults | undefined> {
  try {
    const res = await fetch(url, {
      headers: {
        Authorization: env.PEXELS_API_KEY
      }
    });

    if(!res.ok) throw new Error("Fetch images error!\n");

    const imagesResults: ImagesResults = await res.json();

    //Parse data with zod schema
    const parsedData = ImagesSchemaWithPhotos.parse(imagesResults);

    if(parsedData.total_results === 0) return undefined;
    return parsedData;
  } catch (err) {
    if(err instanceof Error) console.log(err.stack);
  }
}