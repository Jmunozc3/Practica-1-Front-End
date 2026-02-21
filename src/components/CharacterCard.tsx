import type { Person } from "../types";
import "./style.css";

type Props = {

  character: Person;
};

export const CharacterCard = ({ character }: Props) => {
  return (
    <div className="Card">


      <h2>{character.name}</h2>

      <p>Gender: {character.gender}</p>

      <p>Birth year: {character.birth_year}</p>



    </div>
  );
};