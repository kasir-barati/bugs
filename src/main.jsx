import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { NoteList } from "./NoteList.jsx";
import { getNotes, saveOrder, waitForChange } from "./server.js";

function App() {
  const [notes, setNotes] = useState(getNotes);

  // long polling
  useEffect(() => {
    let active = true;
    async function poll() {
      while (active) {
        const next = await waitForChange();
        if (active) {
          setNotes(next);
        }
      }
    }
    poll();
    return () => {
      active = false;
    };
  }, []);

  function reorderOnPhone() {
    saveOrder(
      getNotes()
        .map((note) => note.id)
        .reverse(),
    );
  }

  return (
    <>
      <button onClick={reorderOnPhone}>Reorder on your phone</button>
      <NoteList notes={notes} />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
