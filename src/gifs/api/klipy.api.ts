import axios from 'axios';


export const klipyApi = axios.create({
    baseURL: 'https://api.klipy.com/v2',
    params: {
        lang: 'es',
        api_key: import.meta.env.VITE_KLIPY_API_KEY,
    }
})


