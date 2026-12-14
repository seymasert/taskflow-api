const express = require('express');
const logger = require('./src/middlewares/logger');
const taskRoutes = require('./src/routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Tüm istekleri kayıt altına alan Logger middleware'i (en başta, böylece hatalı istekler de loglanır)
app.use(logger);

// Gelen JSON gövdelerini okuyabilmek için
app.use(express.json());

// Ana karşılama endpoint'i
app.get('/', (req, res) => {
  res.json({
    message: 'TaskFlow API çalışıyor 🚀',
    endpoints: {
      listele: 'GET    /api/tasks',
      detay: 'GET    /api/tasks/:id',
      ekle: 'POST   /api/tasks',
      guncelle: 'PUT    /api/tasks/:id',
      sil: 'DELETE /api/tasks/:id',
    },
  });
});

// Görev rotaları
app.use('/api/tasks', taskRoutes);

// Tanımsız endpoint'ler için 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Endpoint bulunamadı: ${req.method} ${req.originalUrl}` });
});

// Genel hata yakalayıcı (ör. bozuk JSON gövdesi)
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: status === 400 ? 'Geçersiz JSON gövdesi' : 'Sunucu hatası',
  });
});

app.listen(PORT, () => {
  console.log(`TaskFlow API http://localhost:${PORT} adresinde çalışıyor`);
});
