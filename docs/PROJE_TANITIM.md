# TaskFlow — Proje Tanıtım Dokümanı

**Proje:** TaskFlow — Görev ve Proje Yönetim Sistemi API'si
**Eğitim:** Backend Geliştirme (Node.js ile Backend Programlama)
**Geliştiren:** Şeyma Sert
**Tarih:** Aralık 2026

## 1. Projenin Amacı

Bu projenin amacı, eğitim boyunca öğrenilen Node.js, Express.js, REST API tasarımı, routing, middleware ve CRUD konularını gerçek hayatta kullanılabilecek bir sistem üzerinde uygulamaktır. Sonuçta, bir yazılım ekibinin görevlerini yönetebileceği çalışan bir REST API ortaya çıkmıştır.

## 2. Senaryo

Bir yazılım şirketi, ekip içindeki görevleri, projeleri ve çalışanların sorumluluklarını tek bir yerden takip etmek istemektedir. Şu an görevler dağınık şekilde (mesajlaşma, tablolar) takip edildiği için kimin hangi işi yaptığı ve işlerin hangi aşamada olduğu net değildir.

TaskFlow API bu ihtiyaca çözüm olarak:

- yeni görev oluşturulmasını,
- görevin bir çalışana atanmasını,
- görevin durumunun (yapılacak / devam ediyor / tamamlandı) takibini,
- görevlerin önceliklendirilmesini (düşük / orta / yüksek)

sağlar. Bir web ya da mobil arayüz bu API'ye bağlanarak ekip paneli olarak kullanılabilir.

## 3. Sistem Mimarisi

Proje katmanlı bir yapıda geliştirilmiştir:

| Katman | Dosya | Görevi |
|---|---|---|
| Giriş noktası | `server.js` | Express uygulamasını başlatır, middleware ve rotaları bağlar |
| Routing | `src/routes/taskRoutes.js` | URL ve HTTP metotlarını ilgili fonksiyonlara yönlendirir |
| Controller | `src/controllers/taskController.js` | CRUD iş mantığı ve veri kontrolleri |
| Middleware | `src/middlewares/logger.js` | Her isteği zaman damgasıyla konsola ve log dosyasına yazar |
| Veri | `src/data/tasks.json` | Görevlerin JSON formatında saklandığı dosya |

İstek akışı: **İstemci (Postman) → Logger → JSON okuyucu → Router → Controller → tasks.json → JSON yanıt**

## 4. Veri Modeli

Her görev şu alanlardan oluşur: `id`, `title` (zorunlu), `description`, `status`, `priority`, `assignee`, `dueDate`, `createdAt`, `updatedAt`.

## 5. Endpoint Listesi

| İşlem | Method | Endpoint | Başarılı Yanıt |
|---|---|---|---|
| Görev ekleme | POST | `/api/tasks` | 201 Created |
| Görev listeleme | GET | `/api/tasks` | 200 OK |
| Görev detayı | GET | `/api/tasks/:id` | 200 OK |
| Görev güncelleme | PUT | `/api/tasks/:id` | 200 OK |
| Görev silme | DELETE | `/api/tasks/:id` | 200 OK |

Bulunamayan görevlerde `404 Not Found`, eksik veya hatalı veride `400 Bad Request` döner.

## 6. Logger Middleware

Tüm isteklerden önce çalışan logger, yanıt tamamlandığında şu formatta bir satır üretir:

```
[2026-12-12T18:30:12.104Z] POST /api/tasks -> 201 (2 ms)
```

Bu satır hem konsola yazılır hem de `logs/requests.log` dosyasına eklenir.

## 7. Test Süreci

Tüm CRUD uçları Postman ile test edilmiştir. Hazır test koleksiyonu `postman/` klasöründedir; ekran görüntüleri `docs/screenshots/` klasöründe yer alır.

## 8. Ekstra Geliştirmeler

Zorunlu kapsama ek olarak `status` ve `priority` alanlarına göre filtreleme (`GET /api/tasks?status=completed`) ve temel veri doğrulama (400 hata mesajları) eklenmiştir.

## 9. Kazanımlar

Bu proje ile Node.js çalışma ortamı, Express ile sunucu kurma, REST mimarisine uygun endpoint tasarımı, router/controller ayrımı, middleware yazımı, JSON dosya işlemleri ve Postman ile API testi uygulamalı olarak pekiştirilmiştir.
