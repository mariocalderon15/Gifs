import  { act, renderHook } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { useGifs } from "./useGifs";
import * as gifsActions from "../actions/get-gifs-by-query.actions";


describe('useGifs', () =>{
    

    test('should return default values and methods', () =>{
       const {result} = renderHook(() => useGifs());

       expect(result.current.gifs.length).toBe(0);
       expect(result.current.previousTerm.length).toBe(0)
       expect(result.current.handleSearch).toBeDefined();
       expect(result.current.handleTermClick).toBeDefined();

    });



    test('should return a list of gifs', async() => {
        //handleSearch
       
        const {result} = renderHook( () => useGifs());
       
        await act( async()=>{
         await result.current.handleSearch('goku');
        })
       
        expect(result.current.gifs.length).toBe(10);
 
    });

    test('should return a list of gifs when handleTermClicked is called', async()=>{

        const {result} = renderHook( () => useGifs());

        await act( async() =>{
            await result.current.handleTermClick('goku');
        });

        expect(result.current.gifs.length).toBe(10);

    });

    test('should return a list of gifs from cache', async()=>{

        const {result} = renderHook(()=> useGifs());

        await act(async()=>{
            await result.current.handleTermClick('goku');
        });

        expect(result.current.gifs.length).toBe(10);

        vi.spyOn(gifsActions, 'getGifsByQuery')
        .mockRejectedValue(new Error('this is my custom Error'));


        await act(async()=>{
            await result.current.handleTermClick('goku');
        });

        expect(result.current.gifs.length).toBe(10);
    });

    test('should return no more than 8 previous terms', async()=>{

        const {result} = renderHook( () => useGifs());

        vi.spyOn(gifsActions, 'getGifsByQuery').mockResolvedValue([]);
       

        await act(async() =>{
            await result.current.handleSearch('goku');
             await result.current.handleSearch('goku1');
        });

        expect(result.current.previousTerm).toStrictEqual(['goku1']);

    })

})