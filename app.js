const express = require('express');
const app = express();
const port = 3000;

let users = [
  { id: 1, name: 'Иван', age: 18 },
  { id: 2, name: 'Петр', age: 20 },
  { id: 3, name: 'Дарья', age: 16 }
];

// Middleware для парсинга JSON
app.use(express.json());

// Главная страница
app.get('/', (req, res) => {
  res.send('Главная страница');
});

// ===== CRUD =====

// CREATE — добавить пользователя
app.post('/users', (req, res) => {
  const { name, age } = req.body;

  const newUser = {
    id: Date.now(),
    name,
    age
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// READ — получить всех
app.get('/users', (req, res) => {
  res.json(users);
});

// READ — получить одного
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  res.json(user);
});

// UPDATE — обновить
app.patch('/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  const { name, age } = req.body;

  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;

  res.json(user);
});

// DELETE — удалить
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.send('Ok');
});

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
