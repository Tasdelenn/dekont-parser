
# Dekont Bilgi Çıkarıcı

Bu web uygulaması, kullanıcıların dekont görsellerini (PNG, JPG) veya PDF dosyalarını yükleyerek içerisindeki önemli bilgileri yapay zeka yardımıyla otomatik olarak çıkarmasını sağlar. Google Gemini modeli kullanılarak geliştirilen bu araç, dekontlardaki İsim, Soyisim, IBAN, Tutar, Tarih gibi verileri tanır ve yapılandırılmış bir JSON formatında sunar.



## ✨ Özellikler

- **Dosya Yükleme:** Sürükle-bırak veya dosya seçme yoluyla kolayca dekont yükleme.
- **Geniş Format Desteği:** PNG, JPG, WEBP ve PDF formatındaki dekontları destekler.
- **Yapay Zeka Destekli Veri Çıkarma:** Google Gemini API'si ile metin ve verileri yüksek doğrulukla tanır.
- **Yapılandırılmış Çıktı:** Çıkarılan bilgileri düzenli bir şekilde gösterir.
- **JSON Olarak Kopyalama:** Elde edilen verileri tek tuşla JSON formatında panoya kopyalama imkanı.
- **Kullanıcı Dostu Arayüz:** Temiz, modern ve sezgisel bir tasarım.
- **Hata Yönetimi:** Geçersiz dosyalar veya API hataları için anlaşılır geri bildirimler sunar.

## 🚀 Kullanılan Teknolojiler

- **Frontend:** React, TypeScript
- **Stil:** Tailwind CSS
- **Geliştirme Ortamı:** Vite
- **Yapay Zeka:** Google Gemini API (`@google/genai`)

## 🛠️ Kurulum ve Çalıştırma

Bu projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları takip edebilirsiniz.

### Gereksinimler

- [Node.js](https://nodejs.org/en/) (versiyon 18 veya üstü)
- [Google Gemini API Anahtarı](https://aistudio.google.com/app/apikey)

### Adım Adım Kurulum

1.  **Projeyi Klonlayın:**
    Bu repoyu bilgisayarınıza indirin.
    ```bash
    git clone https://github.com/sizin-kullanici-adiniz/dekont-bilgi-cikarici.git
    ```

2.  **Proje Dizinine Girin:**
    İndirdiğiniz proje klasörünün içine girin.
    ```bash
    cd dekont-bilgi-cikarici
    ```

3.  **Gerekli Paketleri Yükleyin:**
    Projenin ihtiyaç duyduğu kütüphaneleri yüklemek için aşağıdaki komutu çalıştırın.
    ```bash
    npm install
    ```

4.  **API Anahtarını Ayarlayın:**
    Google Gemini API anahtarınızı projeye eklemeniz gerekmektedir.
    - Proje ana dizininde `.env` adında yeni bir dosya oluşturun.
    - Oluşturduğunuz `.env` dosyasının içine aşağıdaki satırı ekleyin ve `YOUR_GEMINI_API_KEY` yazan yeri kendi API anahtarınızla değiştirin:
    - API KEY 'inizi hemncecik test etmek için web browser adres alanına aşağıdaki sorguyu gönderbilirsiniz. Sorgu sonucunda, eğer API KEY 'iniz kullanılabilir durumda ise "google ai model listesi" json formatında dönecektir. 
      ```
      VITE_API_KEY=YOUR_GEMINI_API_KEY
	  GEMINI_API_KEY=YOUR_GEMINI_API_KEY
      ```
    - **Not:** API anahtarınızı nasıl alacağınızı bilmiyorsanız, [Google AI Studio](https://aistudio.google.com/app/apikey) sayfasını ziyaret ederek ücretsiz bir anahtar oluşturabilirsiniz.

5.  **Uygulamayı Başlatın:**
    Her şey hazır! Geliştirme sunucusunu başlatmak için aşağıdaki komutu çalıştırın.
    ```bash
    npm run dev
    ```

6.  **Uygulamayı Görüntüleyin:**
    Komutu çalıştırdıktan sonra terminalde size verilen adresi (genellikle `http://localhost:5173`) tarayıcınızda açarak uygulamayı kullanmaya başlayabilirsiniz.
