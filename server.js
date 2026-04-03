const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Kullanıcıya göstereceğimiz arayüz dosyalarını (HTML) sunar
app.use(express.static('public'));

// Proxy (Emülatör) Yönlendirme Ayarları
app.use('/proxy', createProxyMiddleware({
    target: 'https://google.com', // Varsayılan hedef
    router: function(req) {
        // Kullanıcının girdiği URL'yi hedef olarak belirler
        if(req.query.url) {
            return req.query.url;
        }
        return 'https://google.com';
    },
    changeOrigin: true,
    ws: true,
    secure: false, // Sertifika hatalarını atla
    pathRewrite: {
        '^/proxy': '', // Arka planda çalışırken /proxy ekini gizle
    }
}));

// Sunucuyu başlat
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Sunucu aktif. Port: ${PORT}`);
});
