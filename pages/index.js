// pages/index.js

import { useEffect, useState } from "react";

export default function Home() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  const loadItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const addItem = async () => {
    if (!name.trim()) return;

    await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setName("");
    loadItems();
  };

  const deleteItem = async (id) => {
    await fetch(`/api/items?id=${id}`, { method: "DELETE" });
    loadItems();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#fdebef", // pink soft
        padding: "40px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Bunga kiri atas */}
      <div
        style={{
          position: "absolute",
          top: "-30px",
          left: "-20px",
          width: "160px",
          height: "160px",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          opacity: "0.18",
        }}
      />

      {/* Bunga kanan bawah */}
      <div
        style={{
          position: "absolute",
          bottom: "-40px",
          right: "-20px",
          width: "180px",
          height: "180px",
          backgroundImage:
            "url('https://i.ibb.co/PgctcF3/floral-soft.png')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          opacity: "0.18",
        }}
      />

      <div
        style={{
          background: "white",
          padding: "30px",
          maxWidth: "500px",
          margin: "0 auto",
          borderRadius: "20px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          position: "relative",
          zIndex: 10,
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#d45b78", // pink rose
            marginBottom: "20px",
          }}
        >
          🌸 TO DO LIST APP 🌸
        </h1>

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Nama item..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #e8b7c8",
              outline: "none",
            }}
          />
          <button
            onClick={addItem}
            style={{
              backgroundColor: "#f29ab5",
              border: "none",
              padding: "10px 16px",
              borderRadius: "10px",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Tambah
          </button>
        </div>

        <ul style={{ padding: 0 }}>
          {items.map((item) => (
            <li
              key={item.id}
              style={{
                listStyle: "none",
                background: "#ffe6ee",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {item.name}

              <button
                onClick={() => deleteItem(item.id)}
                style={{
                  backgroundColor: "#ff7b98",
                  border: "none",
                  color: "white",
                  padding: "6px 12px",
                  fontSize: "12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
