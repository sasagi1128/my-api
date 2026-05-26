const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// テスト用エンドポイント（DBなしで動く）
app.get('/testAPI', (req, res) => {
  res.json({ message: 'Express is running in Docker!' });
});

// MongoDBに接続
const mongoURL = process.env.MONGO_URL || 'mongodb://mongo:27017/mydb';
mongoose.connect(mongoURL)
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.log('MongoDB error:', err));

// サンプルのモデル
const ItemSchema = new mongoose.Schema({ name: String });
const Item = mongoose.model('Item', ItemSchema);

// CRUD エンドポイント
app.get('/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.post('/items', async (req, res) => {
  const item = await Item.create({ name: req.body.name });
  res.json(item);
});

app.put('/items/:id', async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true });
  res.json(item);
});

app.delete('/items/:id', async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
