# 🧩 Frontend Bileşen (Component) Dokümantasyonu

Bu belge, sistemin altyapısını oluşturan Atomik yapı taşlarının (Atom, Molekül ve Organizmalar) ve bunları birleştiren Ana Sayfaların (Pages) ne işe yaradığını açıklamaktadır. 

Projeye yeni bir yazılımcı katıldığında bu belgeye bakarak hangi parçanın nerede kullanıldığını kolayca anlayabilir.

---

## 1. ATOMLAR (`src/components/atoms/`)
Sistemin en küçük, veritabanından habersiz ve sadece görsel amaçlı yapı taşlarıdır. Neredeyse her sayfada kullanılırlar.

| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`Button.jsx`** | Sistemin standart tıklanabilir butonudur. Renk (variant) ve boyut parametreleri alır. | `Form` ve `Table` olan tüm sayfalarda, menülerde. |
| **`Input.jsx`** | Kullanıcıdan metin, sayı veya tarih (datetime) girişi almak için kullanılan standart metin kutusudur. Label desteği vardır. | Yeni kayıt formlarında ve arama filtre panellerinde. |
| **`Select.jsx`** | Seçenekler arasından (Gelen, Giden, Kategori vb.) seçim yapılmasını sağlayan standart açılır kutudur (Dropdown). | Kayıt formlarında ve tablo üstü filtrelemelerde. |

---

## 2. MOLEKÜLLER (`src/components/molecules/`)
Atomların birleşmesiyle oluşan ufak modüllerdir.

| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`SearchBar.jsx`** | Yan yana duran bir `Input` ve `Button`'dan oluşur. Hızlı sorgulama yapmak için kullanılır. | `MalzemeTanimPage.jsx` |
| **`MetricCard.jsx`** | Sayfanın üst kısmında anahtar performans (KPI) verilerini gösteren "sayısal bilgi kartlarıdır". | `MalzemeListePage.jsx` |
| **`ConfirmModal.jsx`** | İşlemleri onaylamak için (Emin misiniz?) kullanılan bulanık arka planlı şık uyarı penceresi. | Ekleme/Silme işlemi olan tüm sayfalarda. |

---

## 3. ORGANİZMALAR (`src/components/organisms/`)
Atom ve Moleküllerin bir araya geldiği, genellikle form gönderme veya tablo çizme gibi "belirli bir işlevi" yerine getiren büyük bloklardır.

### 📍 Genel Rapor (Malzeme Liste) Modülü Organizmalar
| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`MalzemeListeHeader.jsx`** | "Sistem Aktif" durumu ile birlikte üst metrik kartlarını (MetricCard) barındıran başlık bloğu. | `MalzemeListePage.jsx` |
| **`MalzemeListeFilterPanel.jsx`** | Akıllı Arama ve Kategori filtreleme girdilerini barındıran yatay blok. | `MalzemeListePage.jsx` |
| **`MalzemeListeExcelPanel.jsx`** | Kümülatif/Günlük seçimini, tarihi ayarlayan ve Excel çıkarma butonunu barındıran panel. | `MalzemeListePage.jsx` |
| **`MalzemeListeTable.jsx`** | Malzemelerin, mevcut stoklarının ve renkli stok yoğunluk çubuklarının çizildiği ana tablo. | `MalzemeListePage.jsx` |
| **`MalzemeListeDetayModal.jsx`** | Tablodaki "Geçmişi İncele" butonuna basınca açılan ve o malzemenin stok hareket loglarını listeleyen siyah Pop-up ekranı. | `MalzemeListePage.jsx` |

### 📍 Malzeme Tanım Modülü Organizmalar
| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`MalzemeForm.jsx`** | Yeni malzeme tanımlamak için kullanılan veri giriş formu. | `MalzemeTanimPage.jsx` |
| **`MalzemeTable.jsx`** | Sadece malzemelerin temel tanımlarını (Adı, Kodu, Türü) listeleyen tablo. | `MalzemeTanimPage.jsx` |
| **`MalzemeDetayModal.jsx`** | SearchBar ile aranan malzemenin detaylarının gösterildiği Pop-up ekranı. | `MalzemeTanimPage.jsx` |

### 📍 Tür Tanım Modülü Organizmalar
| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`TurForm.jsx`** | Yeni bir malzeme türü/kategorisi girmek için kullanılan form. | `TurTanimPage.jsx` |
| **`TurAccordion.jsx`** | Kayıtlı türleri listeleyen ve tıklandığında aşağıya doğru açılıp "Nerede Kullanılır?" açıklamasını gösteren akordeon panel. | `TurTanimPage.jsx` |

### 📍 Stok Hareket (Log) Modülü Organizmalar
| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`HareketForm.jsx`** | Gelen, Giden, Üretim veya Tüketim gibi hareketlerin malzemeye işlendiği veri formu. | `HareketSayfasiPage.jsx` |
| **`HareketExcelPanel.jsx`** | Stok loglarını tarih bazlı Excel'e dökmek için kullanılan filtre paneli. | `HareketSayfasiPage.jsx` |
| **`HareketTable.jsx`** | Son yapılan stok hareketlerini listeleme ve "Sil/Düzenle" butonlarını barındıran tablo. | `HareketSayfasiPage.jsx` |

### 📍 Dinamik Rapor (POI) Modülü Organizmalar
| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`PoiRaporForm.jsx`** | İki tarih aralığı ve işlem türü belirleyip Pivot tablo sorgusu gönderen form. | `PoiRaporSayfasiPage.jsx` |
| **`PoiRaporTable.jsx`** | Backend'den gelen yatay (Pivot) veriyi dinleyip kolonları otomatik oluşturan esnek tablo. | `PoiRaporSayfasiPage.jsx` |

### 📍 Güvenlik (Login) Modülü Organizmalar
| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`LoginForm.jsx`** | Kullanıcı adı ve şifre alarak JWT veya User kontrolü yapan giriş formu. | `LoginPage.jsx` |
| **`RegisterForm.jsx`** | Sisteme yeni kullanıcı eklemek için kullanılan Kayıt formu. | `LoginPage.jsx` |

### 📍 Genel Uygulama (Menü) Organizmalar
| Bileşen Adı | Ne İşe Yarar? | Nerede Çağrılıyor? |
| :--- | :--- | :--- |
| **`Navbar.jsx`** | Sayfanın en üstünde yer alan, logo ve "Çıkış Yap" menüsünü barındıran yatay çubuk. | Sadece `App.jsx` |
| **`Sidebar.jsx`** | Sayfanın solunda yer alan, modüller arası geçişi sağlayan (Linkler) dikey menü çubuğu. | Sadece `App.jsx` |

---

## 4. SAYFALAR (PAGES - `src/pages/`)
Organizmaları ve Molekülleri birleştiren, Backend (API) ile haberleşen, veriyi çeken ve yöneten "Akıllı" bileşenlerdir. Kullanıcının gördüğü her bir ekran aslında bir Sayfadır.

| Bileşen Adı | Ne İşe Yarar? | Rota (URL) |
| :--- | :--- | :--- |
| **`MalzemeListePage.jsx`** | Ana sayfadır. Tüm malzemeleri, stokları, yoğunluk çubuklarını listeler ve Excel çıktısı verir. | `/` |
| **`MalzemeTanimPage.jsx`** | Yeni malzeme (isim, tür, menşei) eklemek, düzenlemek, detay getirmek ve silmek için kullanılır. | `/malzeme-tanim` |
| **`TurTanimPage.jsx`** | Yeni kategori/tür (Cevher, Kömür vb.) tanımlamak ve İSDEMİR prosesindeki yerini görmek için kullanılır. | `/tur-tanim` |
| **`HareketPage.jsx`** | Malzemelere giriş/çıkış (Üretim/Tüketim vs.) miktar loglarını işlemek ve excel indirmek için kullanılır. | `/hareket-giris` |
| **`PoiRaporPage.jsx`** | Tarih ve işlem türüne göre esnek, kolonları dinamik büyüyen (Pivot) rapor tablosu oluşturur. | `/poi-rapor` |
| **`LoginPage.jsx`** | Sisteme dışarıdan yetkisiz erişimi engeller. Kullanıcıları karşılayan giriş ve kayıt olma ekranıdır. | `/login` |
