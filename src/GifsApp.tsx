import {useState} from 'react'
import { GifsSearched } from './gifs/GifsSearched'
import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'
import { SearchList } from './gifs/SearchList'
//import { mockGifs } from './mock-data/gifs.mock'
import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.actions'

export const GifsApp = () => {

  const [gifs, setGifs] = useState([])
  const [previousTerm, setPreviousTerm] = useState([]);


  const handleSearch = async(query: string = '') =>{

    if(query.length === 0) return;
    if(previousTerm.includes(query))return;

    const currentTerm = previousTerm.slice(0, 7); 
    currentTerm.unshift(query);

    setPreviousTerm(currentTerm);

   const gif = await getGifsByQuery(query);

    setGifs(gif);
  }

   const handleTermClick = async(term: string) =>{
    const gif = await getGifsByQuery(term);
    setGifs(gif);
    console.log({term});
    
  }

  return (
    <>
    {/* HEADER */}
   <CustomHeader tittle='Buscador de Gifs' description='Descubre y comparte el gif perfecto'/>

     {/* SEARCH */}
       <SearchBar placeholder='Buscar Gifs' onQuery={handleSearch}/>

    {/* Busquedas Privadas */}
   <SearchList searches={previousTerm} onLabeClicked={handleTermClick}/>

    {/* Gifs */}
    <GifsSearched gifs={gifs}  />

    </>
  )
}

