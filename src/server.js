// stands in for the backend
let notes = [
  { id: "a", text: "Milk" },
  { id: "b", text: "Eggs" },
  { id: "c", text: "Bread" },
];
let listeners = [];

export function getNotes() {
  return notes;
}

export function saveOrder(ids) {
  notes = ids.map((id) => notes.find((note) => note.id === id));
  listeners.forEach((resolve) => resolve(notes));
  listeners = [];
}

export function waitForChange() {
  return new Promise((resolve) => listeners.push(resolve));
}
