import { mulberry32, shuffled } from "@johnmorrisdotca/tane";
import { useState } from "react";

const NAMES = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];

export function Order() {
  const [seed, setSeed] = useState(42);
  return (
    <>
      <ol>
        {shuffled(mulberry32(seed), [...NAMES]).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ol>
      <button type="button" onClick={() => setSeed(seed + 1)}>
        Next seed
      </button>
    </>
  );
}
