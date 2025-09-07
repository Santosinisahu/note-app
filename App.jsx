import { useState } from "react";
import "./App.css";

const colors = ["#FFEB3B","#FFCC80","#80DEEA","#C5E1A5","#CE93D8"];

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const addNote = () => {
    if (!text) return;
    setNotes([{ id: Date.now(), text, color: colors[Math.floor(Math.random()*colors.length)] }, ...notes]);
    setText("");
  };

  const deleteNote = (id) => setNotes(notes.filter(n=>n.id!==id));

  return (
    <div className="note-app">
      <h1>📝 Notes</h1>
      <div className="note-input">
        <textarea placeholder="Write a note..." value={text} onChange={e=>setText(e.target.value)}/>
        <button onClick={addNote}>Add</button>
      </div>
      <div className="notes-grid">
        {notes.map(n=>(
          <div key={n.id} className="note-card" style={{background:n.color}}>
            <p>{n.text}</p>
            <button onClick={()=>deleteNote(n.id)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}
