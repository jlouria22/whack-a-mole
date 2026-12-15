import { useGame } from "./GameContext";

import Game from "./game";
import Scoreboard from "./ScoreBoard";
import Start from "./start";


export default function App() {
  const { playing } = useGame();
  return (
    <>
      <h1>Whack a Mole</h1>
      {playing ? (
        <>
          <Scoreboard />
          <Game />
        </>
      ) : (
        <Start />
      )}
    </>
  );
}
