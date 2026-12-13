import { useEffect, useState } from "react";
import { saveOrder } from "./server.js";

export function NoteList({ notes }) {
  const savedKeys = notes.map((note) => note.id);
  const [order, setOrder] = useState(savedKeys);

  // Removing this useEffect causes your other sessions from missing updates on other devices!
  useEffect(() => {
    setOrder(savedKeys);
  }, [savedKeys.join("|")]);

  function move(from, to) {
    const next = [...order];
    [next[from], next[to]] = [next[to], next[from]];
    setOrder(next);
  }

  return (
    <>
      <ul style={{ listStyleType: "none" }}>
        {order.map((id, index) => (
          <li
            key={id}
            style={{
              display: "flex",
              marginBottom: "6px",
              flexDirection: "row",
              justifyContent: "center",
              gap: "6px",
            }}
          >
            <button
              disabled={index === 0}
              onClick={() => move(index, index - 1)}
            >
              up
            </button>
            <button
              disabled={index === order.length - 1}
              onClick={() => move(index, index + 1)}
            >
              down
            </button>{" "}
            {notes.find((note) => note.id === id).text}
          </li>
        ))}
      </ul>

      <button onClick={() => saveOrder(order)}>Save</button>
    </>
  );
}
