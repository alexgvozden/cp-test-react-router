import { useState } from "react";
import { tips, tipAt } from "../tips";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(tipAt(0));

  function next() {
    const nextIndex = (index + 1) % tips.length;
    setIndex(nextIndex);
    setShown(tipAt(nextIndex));
  }

  return (
    <main>
      <h1>Trip tips</h1>
      <p>Small tips for a short trip, one at a time.</p>
      <p>{shown}</p>
      <button onClick={next}>Next tip</button>
    </main>
  );
}
