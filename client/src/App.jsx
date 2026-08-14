import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";

function App() {
  const [emotion, setEmotion] = useState("");
  const [intensity, setIntensity] = useState("");
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

 const fetchEntries = async (emotion) => {
  let url = "http://localhost:3000/entries";

  if (emotion) {
    url += `?emotion=${emotion}`;
  }

  const res = await fetch(url);
  const data = await res.json();
  setEntries(data);
};

const filteredEntries = entries.filter((entry) => {
  return (
    entry.emotion?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.note?.toLowerCase().includes(searchTerm.toLowerCase())
  );
});

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!emotion || !intensity) {
  alert("Please fill all the fields.");
  return;
}

    await fetch("http://localhost:3000/entry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ emotion, intensity, note }),
      
    });

    fetchEntries(); // refresh list

    setEmotion("");
    setIntensity("");
    setNote("");
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("You okay with deleting this entry?");

  if (!confirmDelete) return;

  await fetch(`http://localhost:3000/entry/${id}`, {
    method: "DELETE",
  });

  fetchEntries();
};

  const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
};


  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "25px" }}>TIME CAPSULE</h1>
     <p style={{ marginBottom: "20px" }}>
    Some moments deserve to remain exactly as they were felt.
    </p>

    <div style={{ marginBottom: "40px" }}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Emotion in one word (e.g. relaxed, focused, etc.)"
          value={emotion}
          onChange={(e) => setEmotion(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          min="1"
          max="5"
          placeholder="Intensity (1-5)"
          value={intensity}
          onChange={(e) => setIntensity(e.target.value)}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={inputStyle}
        />

        <button
  type="submit"
  style={{
    width: "100%",
    padding: "10px",
    backgroundColor: "#623a95",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
  }}
>
  Save Entry
</button>

      </form>

  {/*Search bar*/}
  <div
  style={{
    position: "relative",
    margin: "20px 0",
  }}
>
  <FaSearch
    style={{
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#999",
      fontSize: "16px",
    }}
  />

  <input
    type="text"
    placeholder="Search emotions or notes..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={{
      width: "100%",
      padding: "12px 12px 12px 45px",
      borderRadius: "10px",
      border: "1px solid #555",
      backgroundColor: "#2b2b2b",
      color: "white",
      fontSize: "16px",
      outline: "none",
      boxSizing: "border-box",
    }}
  />
</div>

{/*Filter*/}
  </div>
      <div style={{ margin: "20px", width: "100%" }}>
  <button onClick={() => fetchEntries()}>All</button>
  <button onClick={() => fetchEntries("calm")}>Calm</button>
  <button onClick={() => fetchEntries("focused")}>Focused</button>
  <button onClick={() => fetchEntries("anxious")}>Anxious</button>
  </div>

      <h2 style={{ marginBottom: "15px", fontSize: "30px" }}>Entries</h2>

{
  filteredEntries.length > 0 ? (
    filteredEntries.map((entry) => (
      <div
        key={entry.id}
        style={{
          border: "1px solid #eee",
          padding: "14px",
          marginBottom: "12px",
          borderRadius: "10px",
          backgroundColor: "#1c1433",
        }}
      >
        <p>
          <b>{entry.emotion}</b> — Intensity: {entry.intensity}
        </p>

        <p>{entry.note}</p>

        <small>
          {new Date(entry.created_at).toLocaleString()}
        </small>

        <button
          onClick={() => handleDelete(entry.id)}
          style={{
            marginTop: "8px",
            backgroundColor: "#ff4d4d",
            color: "white",
            border: "none",
            padding: "6px 10px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "12px",
          }}
        >
          Delete
        </button>
      </div>
    ))
  ) : (
    <p
      style={{
        textAlign: "center",
        color: "#aaa",
        marginTop: "20px",
      }}
    >
      No matching journal entries found.
    </p>
  )
}
    </div>
  );
}

export default App;
