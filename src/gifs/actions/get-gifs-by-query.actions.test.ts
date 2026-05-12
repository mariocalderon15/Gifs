import { beforeEach, describe, expect, test, vi } from "vitest";
import AxiosMockAdapter from "axios-mock-adapter";

import { getGifsByQuery } from "./get-gifs-by-query.actions";
import { klipySearchResponseMock } from './../../../test/mock/klipy.response.data';
import { klipyApi } from "../api/klipy.api";


describe('GetGifsByQuery', () => {

    let axiosMock = new AxiosMockAdapter(klipyApi);

    beforeEach(() => {
        //axiosMock.reset();
        axiosMock = new AxiosMockAdapter(klipyApi);
    });

    test('should return a list of gif', async () => {

        //const gifs = await getGifsByQuery('goku');
        //const [gifs1] = gifs;
        //console.log(gifs);

        //expect(gifs.length).toBe(10);

        // expect(gifs1).toStrictEqual({
        // id: expect.any(String),
        // height: expect.any(Number),
        // title: expect.any(String),
        // url: expect.any(String),
        // width: expect.any(Number),
        // });

    });

    test('should return a list of all gifs', async () => {

        axiosMock.onGet('/search?').reply(200, klipySearchResponseMock)

        const gifs = await getGifsByQuery('goku');

        expect(gifs.length).toBe(20);

        gifs.forEach(gif => {
            expect(typeof gif.id).toBe("string");
            expect(typeof gif.title).toBe("string");
            expect(typeof gif.url).toBe("string");
            expect(typeof gif.width).toBe("number");
            expect(typeof gif.height).toBe("number");
        });
    });


    test('should return an empty list of gifs if query is empty', async () => {
        //axiosMock.onGet( '/search?').reply(200, { data: [] });

        axiosMock.restore();

        const gifs = await getGifsByQuery('');
        console.log(gifs);

        expect(gifs.length).toBe(0);
    });

    test('should handle error when the API returns an error', async () => {

        const consoleErrorSpy = vi.spyOn(console,'error').mockImplementation(() => {});


        axiosMock.onGet('/search?').reply(400, {
            data: {
                message: 'Bad Request',
            }
        });

        const gifs = await getGifsByQuery('goku');

        console.log(gifs);
        expect(gifs.length).toBe(0);
        expect(consoleErrorSpy).toHaveBeenCalled();
        expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
        expect(consoleErrorSpy).toHaveBeenLastCalledWith( expect.anything());
    })
})