import { useRef, useState } from 'react';
import { getGifsByQuery } from '../actions/get-gifs-by-query.actions';
import type { Gif } from '../interfaces/klipy.interface';

// MANTIENE UN ESTADO GLOBAL DEL CACHE!
//const gifsCache: Record<string, Gif[]> = {}

export const useGifs = () => {

    const [gifs, setGifs] = useState<Gif[]>([]);
    const [previousTerm, setPreviousTerm] = useState<string[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({});

    const handleSearch = async (query: string = '') => {

        query.trim().toLocaleLowerCase();

        if(query.length === 0) return;
        if(previousTerm.includes(query)) return;

        const currentTerm = previousTerm.slice(0, 5);
        currentTerm.unshift(query);

        setPreviousTerm(currentTerm);

        const gif = await getGifsByQuery(query);
        setGifs(gif);

        gifsCache.current[query] = gif;
    }

    const handleTermClick = async (term: string) => {

        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        }

        const gif = await getGifsByQuery(term);
        setGifs(gif);
        gifsCache.current[term] = gif;
    }
    return {
        //VALUES / PROPS
        gifs,

        //METHOS / ACCIONS
        handleSearch,
        handleTermClick,
        previousTerm,
    }
}
