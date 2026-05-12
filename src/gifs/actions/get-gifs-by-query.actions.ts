import type { KlipyResponse } from '../interfaces/klipy.responses';
import type { Gif } from '../interfaces/klipy.interface';
import { klipyApi } from '../api/klipy.api';


export const getGifsByQuery = async (query: string): Promise<Gif[]> => {

    if (query.trim().length === 0) {
        return [];
    }

    try {
        const response = await klipyApi<KlipyResponse>('/search?', {
            params: {
                q: query,
                limit: 10,
            }
        });

        //console.log(response);

        return response.data.results.map((gif) => ({
            id: gif.id,
            title: gif.title,
            url: gif.url,
            width: Number(gif.media_formats.gif.dims[0]),
            height: Number(gif.media_formats.gif.dims[1]),
        }))

    } catch (error) {
        console.error(error);
        return [];
    }

}

//https://api.klipy.com/v2/search?q=cat&key=B7NNfFVyQci6HQGfPx1byxiryT6DkHBKxor0zJtZSDyriWro9VMbulH9GGUWaAn0