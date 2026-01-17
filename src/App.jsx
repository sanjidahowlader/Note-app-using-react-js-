import { useState } from "react";

export default function App() {
  const [show, setShow] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [notes, setNotes] = useState([]);

  return (
    <div className="bg-[url(top-view-notepad-with-little-bow-purple-pen-dark-red-table-with-copy-place.jpg)] bg-cover bg-center relative text-white min-h-screen p-8">
       <h1 className="text-4xl text-blue-100 text-center mb-8"> 📝My Note App</h1>
      {/* Notes Grid  */}
      <div className="max-w-[1200px] mx-auto grid gap-10
        lg:grid-cols-3 md:grid-cols-2 grid-cols-1">

        {/* Add Note Card */}
        <div
          onClick={() => {
            setShow(true);
            console.log("Popup Open");
          }}
          className="cursor-pointer hover:scale-105 duration-300
          bg-zinc-400 border-2 border-dashed border-white
          flex items-center justify-center rounded-2xl h-20"
        >
          <p className=" text-black"> + Add a new note</p>
        </div>

        {/* Show Notes */}
        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-zinc-800 rounded-2xl p-5 relative"
          >
            <h2 className="text-xl font-bold mb-2">{note.title}</h2>
            <p className="text-zinc-300">{note.desc}</p>

            {/* Delete Button */}
            <button
              onClick={() => {
                console.log("Delete note id:", note.id);
                setNotes(notes.filter(n => n.id !== note.id));
              }}
              className="absolute top-3 right-3 text-red-400 hover:text-red-600"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Popup */}
      {show && (
        <div
          className="absolute w-[400px] p-4 border border-white
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          rounded-2xl bg-zinc-900"
        >
          <h1 className="text-xl font-bold mb-4 text-center text-zinc-300">
            Add new note
          </h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              if (!title || !desc) {
                console.log("Empty field");
                return;
              }

              const newNote = {
                id: Date.now(),
                title,
                desc,
              };

              console.log("New Note:", newNote);

              setNotes([...notes, newNote]);
              setTitle("");
              setDesc("");
              setShow(false);
            }}
            className="flex flex-col gap-4"
          >
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title..."
              className="px-2 py-1 rounded-md bg-transparent border border-white/60"
            />

            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows="5"
              placeholder="Enter description..."
              className="px-3 py-1 rounded-md bg-transparent border border-white/60"
            />

            <button
              type="submit"
              className="bg-blue-500 py-1 rounded-xl font-bold w-full"
            >
              Add Note
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
