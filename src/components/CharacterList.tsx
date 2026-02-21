import type { Person } from "../types";
import { CharacterCard } from "./CharacterCard";

type Props = {

  characters: Person[];
};

export const CharacterList = ({ characters }: Props) => {

  return (

    <div>
      {characters.map((p) => (

        <CharacterCard key={p.url} character={p} />

      ))}
    </div>
  );
};