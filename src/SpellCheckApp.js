import { useState } from "react";

const dictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

export default function SpellCheckApp() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const input = e.target.value;
    setText(input);

    const words = input.split(" ");
    const fixedWords = words.map((w) => {
      const replacement = dictionary[w.toLowerCase()];
      return replacement || w;
    });

    const firstFix = fixedWords.find((w, i) => w !== words[i]);
    setSuggestion(firstFix || "");
  };

  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Enter text..."
        rows={5}
        cols={40}
      />
      {suggestion && (
        <p>
          Did you mean: <strong>{suggestion}</strong>?
        </p>
      )}
    </div>
  );
}