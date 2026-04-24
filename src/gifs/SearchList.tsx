import type { FC } from "react"


interface Props{
    searches: string[],

    onLabeClicked: (term: string) => void;
}

export const SearchList: FC<Props> = ({searches, onLabeClicked}) => {
  return (
    <div className="previous-searches">
        <h2>Busquedas Previas</h2>
        <ul className='previous-searches-list'>
            {searches.map((term)=>(
              <li key={term} onClick={ () => {onLabeClicked(term)}}>
                 {term}</li>
            ))}
        </ul>
    </div>
  )
}
