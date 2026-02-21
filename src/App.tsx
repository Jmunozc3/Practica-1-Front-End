import { useEffect, useState } from "react";
import './App.css'
import type { Person } from "./types";
import { api } from "./api/api";
import { CharacterList } from "./components/CharacterList";

const App = () => {

  const [characters, setCharacters] = useState<Person[]>([]);

  const [error, setError] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(true);

  const [nextPage, setNext] = useState<number>(1);

  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchCharacters = async (page: number) => {

    setLoading(true);
    setError(null);

    await api
      .get(`/people/?page=${page}`)
      .then((e) => { 
        setCharacters((prev) => [...prev, ...e.data.results]);
          if (!e.data.next) setHasMore(false);
        }
      )
      .catch((e) => {
        const status = e?.response?.status;
        if(status === 404){
          setError(`No hay más paginas que esten disponibles: ${e}`);
          setHasMore(false);
        }else{
          setError(`Error al obtener los datos: ${e}`);
        }
        
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCharacters(1);
  }, []);

  return (
    <div className="Container">
       <h1 className="Titulo"> Personajes Star Wars</h1>
      
      <CharacterList characters={characters} />

       {loading && <h2>Loading...</h2>}
       {error && <h3>Error: {error}</h3>}

       <button disabled={!hasMore}  
         
         onClick={() => { 

        const next = nextPage + 1; 
         setNext(next);
         fetchCharacters(next);
        }}

       > Más Personajes </button>

    </div>
  );
};

export default App