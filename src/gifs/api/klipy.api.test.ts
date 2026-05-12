import { describe, expect, test } from "vitest";
import { klipyApi } from "./klipy.api";




describe('KlipyApp',()=>{

    test('should be configured correctly', () =>{

        const params = klipyApi.defaults.params;

        
        expect(klipyApi.defaults.baseURL).toBe('https://api.klipy.com/v2');
        
        expect(params).toStrictEqual({lang: 'es', api_key:import.meta.env.VITE_KLIPY_API_KEY});

    });
})