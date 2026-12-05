// Chỉ để trình duyệt cho phép "Cài đặt ứng dụng". Luôn lấy bản mới từ mạng, không lưu tạm.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request)));
