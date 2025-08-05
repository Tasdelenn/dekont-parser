
import { GoogleGenAI, Type } from "@google/genai";
import type { ReceiptData } from '../types';
import * as cheerio from 'cheerio';

const apiKey = import.meta.env.VITE_API_KEY;

if (!apiKey) {
    throw new Error("VITE_API_KEY ortam değişkeni ayarlanmamış. Lütfen .env dosyasını kontrol edin.");
}

const ai = new GoogleGenAI({ apiKey });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            resolve(reader.result.split(',')[1]);
        }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const receiptSchema = {
    type: Type.OBJECT,
    properties: {
        isim: { type: Type.STRING, description: "Göndericinin adı", nullable: true },
        soyisim: { type: Type.STRING, description: "Göndericinin soyadı", nullable: true },
        iban: { type: Type.STRING, description: "Alıcı IBAN numarası", nullable: true },
        bankaAdi: { type: Type.STRING, description: "Banka adı", nullable: true },
        adres: { type: Type.STRING, description: "Varsa adres bilgisi", nullable: true },
        telefon: { type: Type.STRING, description: "Varsa telefon numarası", nullable: true },
        tutar: { type: Type.NUMBER, description: "İşlem tutarı", nullable: true },
        paraBirimi: { type: Type.STRING, description: "Tutarın para birimi (örn: TRY, USD, EUR)", nullable: true },
        ucret: { type: Type.NUMBER, description: "Varsa işlem ücreti veya komisyon", nullable: true },
        tarih: { type: Type.STRING, description: "İşlem tarihi (YYYY-MM-DD formatında)", nullable: true },
        aciklama: { type: Type.STRING, description: "İşlem açıklaması", nullable: true },
    }
};


export const extractInfoFromReceipt = async (file: File): Promise<ReceiptData> => {
    let documentPart;
    const isTextBased = file.type.includes('xml') || file.type.includes('html') || file.type.includes('xslt');

    if (isTextBased) {
        const textContent = await file.text();
        const $ = cheerio.load(textContent);
        const extractedText = $.root().text().replace(/\s+/g, ' ').trim();
        documentPart = { text: extractedText };
    } else {
        documentPart = await fileToGenerativePart(file);
    }

    const prompt = `Lütfen sağlanan dekont belgesini (resim, PDF, XML veya HTML) analiz edin. Belgeden isim, soyisim, IBAN, banka adı, adres, telefon numarası, işlem tutarı, para birimi, alınan ücret, işlem tarihi ve açıklama gibi bilgileri çıkarın. Sonuçları yalnızca sağlanan JSON şemasına uygun olarak döndürün. Eğer bir bilgi mevcut değilse veya okunamıyorsa, o alan için 'null' değeri kullanın. IBAN'ı boşluk olmadan birleşik yazın.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [{ parts: [{ text: prompt }, documentPart] }],
            config: {
                responseMimeType: "application/json",
                responseSchema: receiptSchema,
            }
        });

        const text = response.text;
        const parsedJson = JSON.parse(text);
        return parsedJson as ReceiptData;

    } catch (error) {
        console.error("Gemini API çağrısı sırasında hata:", error);
        throw new Error("Yapay zeka verileri işlerken bir hata oluştu. Lütfen dosyanın net olduğundan emin olun ve tekrar deneyin.");
    }
};
