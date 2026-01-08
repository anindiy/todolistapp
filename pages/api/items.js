// pages/api/items.js

let items = []; // database sementara

export default function handler(req, res) {
  if (req.method === 'GET') {
    // Ambil semua data
    res.status(200).json(items);
  } 
  
  else if (req.method === 'POST') {
    // Tambah data
    const { name } = req.body;
    const newItem = { id: Date.now(), name };
    items.push(newItem);
    res.status(201).json(newItem);
  }

  else if (req.method === 'DELETE') {
    // Hapus data berdasarkan id
    const { id } = req.query;
    items = items.filter(item => item.id !== parseInt(id));
    res.status(200).json({ message: "Item deleted" });
  }

  else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
}
