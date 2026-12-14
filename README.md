# TaskFlow API — Görev ve Proje Yönetim Sistemi

Node.js ve Express.js ile geliştirilmiş, ekip içi görevlerin oluşturulmasını, çalışanlara atanmasını, durum ve öncelik takibini sağlayan bir **REST API** projesidir.

> Node.js ile Backend Programlama Eğitimi — Bitirme Projesi

## Özellikler

- Görevler için tam **CRUD** (ekleme, listeleme, detay, güncelleme, silme)
- **Logger middleware**: her isteğin method, endpoint, durum kodu, süre ve zaman damgası konsola ve `logs/requests.log` dosyasına yazılır
- Veriler `src/data/tasks.json` dosyasında **JSON** olarak saklanır (sunucu yeniden başlasa da kaybolmaz)
- Ekstra: `status` ve `priority` ile filtreleme, eksik/hatalı veride `400 Bad Request`

## Kullanılan Teknolojiler

- Node.js (v18 veya üzeri)
- Express.js 4
- Postman (test)

## Kurulum ve Çalıştırma

1. Projeyi indirin:
   ```bash
   git clone https://github.com/seymasert/taskflow-api.git
   cd taskflow-api
   ```
2. Bağımlılıkları kurun:
   ```bash
   npm install
   ```
3. Sunucuyu başlatın:
   ```bash
   npm start
   ```
4. Tarayıcıda veya Postman'de açın: `http://localhost:3000`

> Geliştirme sırasında kod değiştikçe otomatik yeniden başlatmak için `npm run dev` kullanılabilir.

## Klasör Yapısı

```
taskflow-api/
├── server.js                     # Uygulamanın giriş noktası
├── package.json
├── src/
│   ├── routes/taskRoutes.js      # Görev endpoint tanımları
│   ├── controllers/taskController.js  # CRUD iş mantığı
│   ├── middlewares/logger.js     # İstek loglama middleware'i
│   └── data/tasks.json           # JSON veri deposu
├── logs/                         # requests.log burada oluşur
├── postman/TaskFlow.postman_collection.json
└── docs/
    ├── PROJE_TANITIM.md
    └── screenshots/              # Postman test ekran görüntüleri
```

## API Endpoint'leri

| Method | Endpoint | Açıklama |
|---|---|---|
| GET | `/api/tasks` | Tüm görevleri listeler (`?status=`, `?priority=` ile filtrelenebilir) |
| GET | `/api/tasks/:id` | Belirli bir görevin detayını getirir |
| POST | `/api/tasks` | Yeni görev oluşturur |
| PUT | `/api/tasks/:id` | Görev bilgilerini günceller |
| DELETE | `/api/tasks/:id` | Görevi siler |

### Görev Veri Modeli

| Alan | Tip | Açıklama |
|---|---|---|
| `id` | number | Otomatik verilir |
| `title` | string | **Zorunlu** — görev başlığı |
| `description` | string | Görev açıklaması |
| `status` | string | `todo`, `in-progress`, `completed` |
| `priority` | string | `low`, `medium`, `high` |
| `assignee` | string | Görevin atandığı çalışan |
| `dueDate` | string | Bitiş tarihi (YYYY-AA-GG) |
| `createdAt` / `updatedAt` | string | Otomatik zaman damgaları |

### Örnek İstek — Görev Ekleme

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Postman ile API testi",
  "description": "Tüm CRUD uçları test edilecek",
  "priority": "high",
  "assignee": "seyma",
  "dueDate": "2026-12-14"
}
```

Yanıt (`201 Created`):

```json
{
  "success": true,
  "message": "Görev oluşturuldu",
  "data": { "id": 4, "title": "Postman ile API testi", "status": "todo", "priority": "high", "...": "..." }
}
```

## Postman ile Test

`postman/TaskFlow.postman_collection.json` dosyasını Postman'e **Import** ederek tüm istekleri hazır şekilde çalıştırabilirsiniz.

## Test Ekran Görüntüleri

| Görev Ekleme | Görev Listeleme |
|---|---|
| ![Ekleme](docs/screenshots/1-ekleme.png) | ![Listeleme](docs/screenshots/2-listeleme.png) |

| Görev Detayı | Görev Güncelleme |
|---|---|
| ![Detay](docs/screenshots/3-detay.png) | ![Güncelleme](docs/screenshots/4-guncelleme.png) |

| Görev Silme | Logger Çıktısı |
|---|---|
| ![Silme](docs/screenshots/5-silme.png) | ![Logger](docs/screenshots/6-logger.png) |

## Proje Tanıtım Dokümanı

Projenin amacı, senaryosu ve sistem özeti için: [docs/PROJE_TANITIM.md](docs/PROJE_TANITIM.md)

---
Geliştiren: **Şeyma Sert**
