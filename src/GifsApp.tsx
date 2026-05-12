import { GifsSearched } from './gifs/GifsSearched'
import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'
import { SearchList } from './gifs/SearchList'
import { useGifs } from './gifs/hooks/useGifs'


export const GifsApp = () => {

  const {gifs, handleSearch, handleTermClick, previousTerm} = useGifs();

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

