const express = require('express');
const app = express(); 
let items = [{ id: 1, name: 'Item 1' }];
 // GET todos los items 
app.get('/', (req, res) => { res.json(items); }); 
// POST un nuevo ítem 
app.post('/items', (req, res) => { 
const newItem = req.body; 
items.push(newItem); 
res.status(201).json(newItem); 
}); 
// Configuración del servidor 
app.listen(3000, () => { 
console.log('Servidor escuchando en el puerto 3000'); 
});
