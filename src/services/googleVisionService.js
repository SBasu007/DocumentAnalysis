import vision from "@google-cloud/vision";

let client;

const initializeClient = () => {
  if (!client) {
    client = new vision.ImageAnnotatorClient({
      credentials: JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON)
    });
  }
  return client;
};

export const extractTextWithVision = async (buffer, type) => {
 try {
    const visionClient = initializeClient();

    // If PDF, using Cloud Vision DOCUMENT OCR
    if (type === "pdf") {
      const [result] = await visionClient.documentTextDetection({
        image: { content: buffer }
      });

      return result.fullTextAnnotation?.text || "";
    }
   
    // If IMAGE, using Cloud Vision TEXT DETECTION
    const [result] = await visionClient.textDetection({
      image: { content: buffer }
    });

    return result.textAnnotations?.[0]?.description || "";

  } catch (err) {
    console.error("Vision API Error:", err);

    return "";
  }
};
