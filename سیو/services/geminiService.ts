
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const getAi = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not set in environment variables.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
}

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    keywordAnalysis: {
      type: Type.OBJECT,
      properties: {
        description: { type: Type.STRING },
        placements: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              keyword: { type: Type.STRING },
              strategy: { type: Type.STRING },
            },
          },
        },
      },
    },
    contentStrategy: {
      type: Type.OBJECT,
      properties: {
        description: { type: Type.STRING },
        ideas: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              outline: { type: Type.STRING },
            },
          },
        },
        guestPosts: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
                website: { type: Type.STRING },
                topic: { type: Type.STRING },
            }
          }
        }
      },
    },
    backlinkOpportunities: {
      type: Type.OBJECT,
      properties: {
        description: { type: Type.STRING },
        opportunities: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              website: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
          },
        },
      },
    },
    mediaPlacement: {
      type: Type.OBJECT,
      properties: {
        description: { type: Type.STRING },
        placements: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              location: { type: Type.STRING },
            },
          },
        },
      },
    },
  },
};


export const getAnalysis = async (competitorUrls: string[]): Promise<AnalysisResult> => {
  const ai = getAi();
  const prompt = `
    شما یک استراتژیست ارشد سئو هستید که برای وبسایت www.kartiam.com کار می‌کنید.
    وبسایت‌های رقیب زیر را تحلیل کنید:
    ${competitorUrls.join(', ')}

    بر اساس تحلیل خود، یک برنامه اقدام جامع سئو برای www.kartiam.com ارائه دهید.
    پاسخ شما باید کاملاً به زبان فارسی و در قالب JSON با اسکیمای ارائه شده باشد.

    ساختار برنامه اقدام:
    1. تحلیل کلمات کلیدی و جایگذاری:
       - 10 تا 15 کلمه کلیدی ارزشمند که رقبا استفاده می‌کنند و www.kartiam.com باید هدف قرار دهد را شناسایی کنید.
       - برای هر کلمه، یک استراتژی جایگذاری دقیق ارائه دهید. صفحه دقیق (مثلاً صفحه اصلی، صفحه محصول خاص، پست وبلاگ) و عنصر (مثلاً تگ H1، توضیحات متا، متن جایگزین تصویر، پاراگراف اول) را مشخص کنید.

    2. استراتژی محتوا:
       - 3 تا 5 موضوع خاص و تأثیرگذار برای پست وبلاگ یا مقاله که www.kartiam.com باید ایجاد کند، پیشنهاد دهید.
       - برای هر موضوع، یک عنوان جذاب و یک طرح کلی مختصر ارائه دهید.
       - 2 تا 3 وب‌سایت خارجی (فرصت‌های پست مهمان) را برای انتشار مقاله و کسب اعتبار پیشنهاد دهید و برای هر کدام یک موضوع مناسب پیشنهاد کنید.

    3. فرصت‌های بک‌لینک:
       - 5 تا 7 وب‌سایت معتبر و مرتبط که www.kartiam.com باید برای دریافت بک‌لینک تلاش کند، شناسایی کنید.
       - برای هر وب‌سایت، توضیح دهید که چرا هدف خوبی است و روشی برای کسب لینک پیشنهاد دهید (مثلاً پست مهمان، لینک در صفحه منابع).

    4. استراتژی جایگذاری رسانه:
       - انواع خاصی از تصاویر و ویدیوها که www.kartiam.com باید ایجاد کند را توصیه کنید.
       - بهترین صفحات یا بخش‌ها در www.kartiam.com را برای قرار دادن این رسانه‌های جدید برای حداکثر تأثیر سئو و تعامل کاربر پیشنهاد دهید.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: analysisSchema,
    },
  });

  const jsonText = response.text.trim();
  return JSON.parse(jsonText);
};

export const generateImage = async (prompt: string): Promise<string> => {
    const ai = getAi();
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '16:9',
        },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
};

export const generateVideo = async (prompt: string, setStatus: (status: string) => void): Promise<string> => {
    // A new instance is created here to ensure the latest API key from the dialog is used.
    const ai = getAi();
    const messages = [
        "در حال آماده‌سازی صحنه...",
        "کارگردان در حال بررسی فیلمنامه است...",
        "نور، دوربین، حرکت!",
        "در حال رندر کردن فریم‌ها...",
        "در حال افزودن جلوه‌های ویژه...",
        "موسیقی متن در حال میکس شدن است...",
        "تقریباً آماده است، در حال بازبینی نهایی..."
    ];
    
    let messageIndex = 0;
    const updateStatus = () => {
        setStatus(messages[messageIndex]);
        messageIndex = (messageIndex + 1) % messages.length;
    };
    
    updateStatus();
    const statusInterval = setInterval(updateStatus, 5000);

    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: '16:9'
        }
    });

    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    clearInterval(statusInterval);
    setStatus("ویدیو با موفقیت ساخته شد! در حال آماده‌سازی برای نمایش.");

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
        throw new Error("لینک دانلود ویدیو یافت نشد.");
    }
    
    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const videoBlob = await videoResponse.blob();
    return URL.createObjectURL(videoBlob);
};
