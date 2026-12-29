import { useState } from "react";
import Tile from "./Tile";

export default function Board() {
  const [board, setBoard] = useState(Array(9).fill(null));

  function handleClick(index): void {
    console.log(index);
  }

  return (
    <section className="grid grid-cols-3 w-sm gap-2">
      {board.map((tile, index) => (
        <Tile key={index} handleClick={() => handleClick(index)} />
      ))}
    </section>
  );
}
