import { useState } from "react";
import { createRoot } from "react-dom/client";
import { NoteList } from "./NoteList.jsx";

function App() {
  const [notes, setNotes] = useState([
    { id: "a", text: "Milk" },
    { id: "b", text: "Eggs" },
    { id: "c", text: "Bread" },
  ]);

  return (
    <>
      <NoteList notes={notes} />
      <button onClick={() => setNotes(notes.filter((note) => note.id !== "b"))}>
        Delete "Eggs"
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
