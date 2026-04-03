const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let items = [];

// Format Response JSON Standar
const formatResponse = (status, data, message) => ({ status, data, message });

// READ All
app.get('/api/items', (req, res) => {
    res.json(formatResponse('OK', items, 'Berhasil ambil data'));
});

// CREATE
app.post('/api/items', (req, res) => {
    const newItem = { id: Date.now().toString(), name: req.body.name };
    items.push(newItem);
    res.status(201).json(formatResponse('OK', newItem, 'Barang ditambahkan'));
});

app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));