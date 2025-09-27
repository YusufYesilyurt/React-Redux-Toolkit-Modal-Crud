# Alışveriş Listem - React Shopping Cart Application

Modern ve responsive bir alışveriş sepeti uygulaması. React, Redux Toolkit ve React Router kullanılarak geliştirilmiştir.

## 🚀 Özellikler

- **Modern UI/UX**: Dark tema ve gradient tasarım
- **Redux State Management**: Merkezi durum yönetimi
- **Responsive Design**: Mobil uyumlu tasarım
- **Real-time Cart Updates**: Anlık sepet güncellemeleri
- **Product Management**: Ürün ekleme/çıkarma işlemleri
- **Price Calculation**: Otomatik toplam fiyat hesaplama

## 🛠️ Teknolojiler

- **React 18**: Component-based UI library
- **Redux Toolkit**: Modern Redux state management
- **React Router**: Client-side routing
- **React Icons**: Icon library
- **CSS3**: Modern styling with flexbox/grid
- **Vite**: Build tool

## 📦 Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn package manager

### Adımlar

1. **Projeyi klonlayın**
   ```bash
   git clone https://github.com/YusufYesilyurt/React-Redux-Toolkit-Shopping-List.git
   cd React-Redux-Toolkit-Shopping-List
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   # veya
   yarn install
   ```

3. **Geliştirme sunucusunu başlatın**
   ```bash
   npm run dev
   # veya
   yarn dev
   ```

4. **Tarayıcınızda açın**
   ```
   http://localhost:5173
   ```

## 🏗️ Proje Yapısı

```bash
src/
├── components/
│   ├── BasketCart.jsx      # Sepet sayfası komponenti
│   └── Products.jsx        # Ürünler listesi komponenti
├── redux/
│   ├── basketSlice.js      # Redux slice tanımları
│   └── store.js           # Redux store konfigürasyonu
├── App.jsx                # Ana uygulama komponenti
├── App.css               # Stil dosyası
├── main.jsx              # Uygulama giriş noktası
└── db.json              # Mock veri dosyası
```

## 🎯 Kullanım

### Ana Sayfa (Ürünler)
- Mevcut ürünlerin listesini görüntüleyin
- "Sepete Ekle" butonu ile ürünleri sepete ekleyin
- Sağ üst köşedeki sepet ikonundan sepet durumunu takip edin

### Sepet Sayfası
- Sepetteki ürünleri görüntüleyin
- "Sil" butonu ile ürünleri sepetten çıkarın
- Toplam tutarı görüntüleyin
- "Ana sayfa" linki ile ürünler sayfasına dönün

## 🔧 Redux Store Yapısı

```javascript
// Initial State
{
  productList: [...], // Ürün listesi
  basket: []          // Sepet öğeleri
}

// Actions
- addToBasket(product)      // Sepete ürün ekle
- removeFromBasket(product) // Sepetten ürün çıkar
```

## 📱 Responsive Design

Uygulama farklı ekran boyutları için optimize edilmiştir:

- **Desktop** (>768px): Yan yana layout
- **Tablet** (594px-768px): Stacked layout
- **Mobile** (<594px): Kompakt layout

## 🎨 Tasarım Özellikleri

### Renk Paleti
- **Background**: `#1e1e2f` (Dark navy)
- **Cards**: `#2e2e42` (Dark gray)
- **Primary**: `#76c7c0` (Teal)
- **Text**: `#e0e0e0` (Light gray)
- **Accent**: `#ffffff` (White)

### Animasyonlar
- Hover efektleri
- Button press animations
- Smooth transitions (250ms)

## 📊 Mock Data

Uygulama `db.json` dosyasından mock veri kullanır:

```json
{
  "id": 1,
  "name": "Ürün Adı",
  "price": 99.99,
  "image": "product-image-url"
}
```

## 🙏 Teşekkürler

- React ekibine harika bir framework için
- Redux ekibine güçlü state management için
- Migros'a ürün görsellerini kullanma izni için

---

**Made with ❤️ using React & Redux**