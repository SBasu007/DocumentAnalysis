import { processDocument } from "../services/processService.js";

export const analyzeDocument = async (req, res) => {
  try {
    const { fileName, fileType, fileBase64, file} = req.body;

    if (!fileName || !fileType || !fileBase64) {
      return res.status(400).json({
        status: "error",
        message: "Missing required fields"
      });
    }

    const result = await processDocument(fileType, fileBase64);

    res.json({
      status: "success",
      fileName,
      ...result
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message
    });
  }
};