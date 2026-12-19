import { useEffect, useState } from "react";

export function NoteList({ notes }) {
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    setSelectedId(null);
  }, [notes]);

  return (
    <>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <button onClick={() => setSelectedId(note.id)}>{note.text}</button>
          </li>
        ))}
      </ul>
      {selectedId && (
        <p>Selected: {notes.find((note) => note.id === selectedId).text}</p>
      )}
    </>
  );
}
