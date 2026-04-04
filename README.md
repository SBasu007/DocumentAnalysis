# AI-Powered Document Analysis & Extraction API

## Description

This is an intelligent document processing system that automatically extracts, analyzes, and summarizes content from multiple document formats. The system leverages AI models to understand document structure and extract key information with high accuracy.

### Approach & Strategy

**Text Extraction Pipeline:**
1. **Multi-format Support**: Handles PDF, DOCX, and image formats seamlessly
2. **Intelligent Fallback Mechanism**: 
   - Primary extraction via native format parsers (pdf-parse, mammoth)
   - Fallback OCR using Google Cloud Vision API for scanned/image documents
   - Tesseract.js as secondary OCR for images
3. **Text Cleaning**: Removes noise, normalizes whitespace, and preserves structure
4. **AI-Powered Analysis**: Google Gemini 2.5 Flash model for intelligent processing

**Entity Extraction & Sentiment Analysis:**
- **Summary Generation**: Concise, contextual summaries using Gemini AI
- **Named Entity Recognition**: Extracts people, organizations, dates, and monetary amounts
- **Post-Processing Filters**: Validates dates (calendar format) and monetary amounts (currency symbols/percentages)
- **Sentiment Classification**: Analyzes overall document tone (Positive/Neutral/Negative)

**Key Innovation:**
- Hybrid extraction approach ensures high accuracy for both native and scanned documents
- Automatic quality validation with minimum content thresholds
- API key-based authentication for secure access
- Cron job monitoring for system health

---

## Tech Stack

### Backend Framework
- **Node.js** 22.12.0
- **Express.js** 5.2.1 - REST API framework

### Document Processing
- **pdf-parse** 2.4.5 - PDF text extraction
- **mammoth** 1.12.0 - DOCX text extraction
- **tesseract.js** 7.0.0 - Client-side OCR for images
- **@google-cloud/vision** - Google Cloud Vision API for advanced OCR

### AI/ML Models
- **Google Generative AI** (@google/generative-ai) - Gemini 2.5 Flash for summarization, entity extraction, and sentiment analysis

### Utilities
- **dotenv** 17.4.0 - Environment variable management
- **cron** 4.4.0 - Scheduled tasks for health monitoring
- **express-middleware** - Custom authentication middleware

### Additional Dependencies
- **pdf-parse-new** 2.0.0 - Alternative PDF parsing
- **pdf-poppler** - PDF to image conversion support

---

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager
- Google Cloud Vision API credentials (optional, for scanned documents)
- Gemini API key (required)

### Step 1: Clone the Repository
```bash
git clone https://github.com/soumyadeep-basu/guvihcl-document-analysis.git
cd guvihcl-document-analysis
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root directory (copy from `.env.example`):

```env
# Server Configuration
PORT=3000
NODE_ENV=production

# API Keys
API_KEY=track2_soumyadeep_basu
GEMINI_API_KEY=your_gemini_api_key_here

# API URLs (for cron health checks)
API_URL=https://your-deployed-url.com/api/health

# Google Cloud Vision (optional, for enhanced OCR)
GOOGLE_APPLICATION_CREDENTIALS_JSON={"type":"service_account","project_id":"...","..."}
```

**How to get API Keys:**
- **Gemini API Key**: Get from [Google AI Studio](https://aistudio.google.com/app/apikey)
- **Google Cloud Vision**: Create service account in [Google Cloud Console](https://console.cloud.google.com/)

### Step 4: Run the Application
```bash
# Development (with auto-reload)
npm install -g nodemon
nodemon src/index.js

# Production
node src/index.js
```

### Step 5: Verify Installation
```bash
curl -X GET http://localhost:3000/api/health \
  -H "x-api-key: track2_soumyadeep_basu"
```

Expected response:
```json
{
  "status": "ok"
}
```

---

## API Usage

### Authentication
All requests require the API key in the header:
```
x-api-key: track2_soumyadeep_basu
```

### Endpoint: Document Analysis

**URL**: `POST /api/document-analyze`

**Request Headers**:
```
Content-Type: application/json
x-api-key: track2_soumyadeep_basu
```

**Request Body**:
```json
{
  "fileName": "sample_document.pdf",
  "fileType": "pdf",
  "fileBase64": "JVBERi0xLjQKJcfsj6IKNSAwIG9iago8PC9UeXBlIC9QYWdl..."
}
```

**Request Parameters**:
| Field | Type | Description |
|-------|------|-------------|
| `fileName` | string | Original file name (for reference) |
| `fileType` | string | File format: `pdf`, `docx`, or `image` |
| `fileBase64` | string | Base64-encoded file content |

**cURL Example**:
```bash
curl -X POST https://your-deployed-url.com/api/document-analyze \
  -H "Content-Type: application/json" \
  -H "x-api-key: track2_soumyadeep_basu" \
  -d '{
    "fileName": "invoice.pdf",
    "fileType": "pdf",
    "fileBase64": "JVBERi0xLjQKJcfsj6IKNSAwIG9iago8PC9UeXBlIC9QYWdl..."
  }'
```

**Response (Success - 200)**:
```json
{
  "status": "success",
  "fileName": "invoice.pdf",
  "summary": "This is an invoice from XYZ Corporation dated March 15, 2026 for services rendered totaling ₹25,000.",
  "entities": {
    "names": ["John Doe"],
    "dates": ["March 15, 2026"],
    "organizations": ["XYZ Corporation"],
    "amounts": ["₹25,000"]
  },
  "sentiment": "Neutral"
}
```

**Response (Error - 401)**:
```json
{
  "status": "error",
  "message": "Unauthorized"
}
```

**Response (Error - 400)**:
```json
{
  "status": "error",
  "message": "Text extraction failed: E3"
}
```

---

## Project Structure

```
guvihcl-document-analysis/
├── README.md                      # Project documentation
├── .env.example                   # Environment template
├── package.json                   # Dependencies
├── src/
│   ├── index.js                  # Express app entry point
│   ├── config/
│   │   └── cron.js               # Health check cron job
│   ├── controllers/
│   │   └── analyzeController.js  # Document analysis endpoint
│   ├── middleware/
│   │   └── auth.js               # API key authentication
│   ├── routes/
│   │   └── route.js              # API routes
│   ├── services/
│   │   ├── aiService.js          # Gemini AI integration
│   │   ├── extractService.js     # Multi-format text extraction
│   │   ├── processService.js     # Document processing pipeline
│   │   └── googleVisionService.js # Vision API fallback
│   ├── utils/
│   │   └── cleanText.js          # Text normalization
│   └── eng.traineddata           # Tesseract language data
└── .gitignore
```

---

## Data Extraction Strategy

### 1. **Text Extraction**
- **PDF Files**: Uses `pdf-parse` to extract text while preserving layout
- **DOCX Files**: Uses `mammoth` for accurate document structure parsing
- **Images**: Applies Tesseract.js OCR with Google Vision API fallback for complex scans(Not implemented on free tier)

### 2. **Entity Extraction**
- Extracts 4 key entity types:
  - **Names**: Person names and individuals mentioned
  - **Organizations**: Company names, institutions, authorities
  - **Dates**: Calendar dates and years (validates format)
  - **Amounts**: Monetary values and percentages (validates currency symbols)
- Uses Gemini AI for intelligent context-aware extraction
- Post-processing filters ensure data quality and accuracy

### 3. **Sentiment Analysis**
- Analyzes overall document tone using Gemini 2.5 Flash
- Classifications: `Positive`, `Neutral`, or `Negative`
- Considers context and language nuances for accurate classification

### 4. **Summary Generation**
- Generates concise, informative summaries (2-3 sentences)
- Preserves key information and context
- Uses Gemini's instruction-following capabilities

### 5. **Quality Assurance**
- Minimum content validation (20+ characters)
- Automatic fallback mechanisms for failed extractions
- Error handling for unsupported formats
- Logging for debugging and monitoring

---

## Deployment

### Deploy on Render

1. **Create Render Account**: https://render.com
2. **Connect GitHub Repository**
3. **Set Environment Variables**:
   - Add all variables from `.env.example`
   - Ensure `NODE_ENV=production` is set
4. **Deploy**: Render auto-deploys on git push

### Deploy on Other Platforms

**Heroku**:
```bash
heroku create your-app-name
git push heroku main
```

**Railway**:
Connect GitHub repo and set environment variables in dashboard

**Vercel (API-only)**:
Use Vercel serverless functions with Node runtime

---

## Monitoring & Health Checks

The application includes a cron job that pings the `/api/health` endpoint every 14 minutes. This ensures:
- Server stays active (prevents cold starts)
- API responsiveness monitoring
- Detection of runtime issues

Check logs for messages: `"GET request sent successfully"`

---

## Testing

### Test with cURL
```bash
# 1. Prepare a base64 encoded file
BASE64_FILE=$(base64 -i sample.pdf)

# 2. Send request
curl -X POST http://localhost:3000/api/document-analyze \
  -H "Content-Type: application/json" \
  -H "x-api-key: <insert api key>" \
  -d "{\"fileName\":\"sample.pdf\",\"fileType\":\"pdf\",\"fileBase64\":\"$BASE64_FILE\"}"
```

### Test with Python
```python
import requests
import base64

# Read and encode file
with open("sample.pdf", "rb") as f:
    file_base64 = base64.b64encode(f.read()).decode()

# Make request
response = requests.post(
    "http://localhost:3000/api/document-analyze",
    json={
        "fileName": "sample.pdf",
        "fileType": "pdf",
        "fileBase64": file_base64
    },
    headers={"x-api-key": "track2_soumyadeep_basu"}
)

print(response.json())
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| API Key returns `undefined` | Ensure `dotenv.config()` runs before service imports. Check `.env` file exists at project root. |
| Vision API returns empty text | Verify `GOOGLE_APPLICATION_CREDENTIALS_JSON` is valid JSON in `.env`. Ensure credentials have Vision API enabled. |
| Cron job not running | Set `NODE_ENV=production` in environment variables. Check Render isn't in sleep mode (upgrade to paid plan). |
| PDF text extraction fails | Document may be scanned/image-based. Fallback OCR will be used automatically. |

---

## Performance Metrics

- **PDF Processing**: ~2-5 seconds (varies by size)
- **DOCX Processing**: ~1-3 seconds
- **Image OCR**: ~5-10 seconds 
- **API Response Time**: <10 seconds (including AI analysis)

---

## Security

- ✅ API key authentication on all endpoints
- ✅ Base64 encoding prevents binary transmission issues
- ✅ Environment variables for sensitive credentials
- ✅ Input validation and error handling
- ✅ No personal data stored (stateless processing)

---

## Future Enhancements

- [ ] Batch document processing
- [ ] Multi-language support
- [ ] Advanced layout analysis (table extraction)
- [ ] Custom entity type definition
- [ ] Document classification (invoice, contract, report, etc.)
- [ ] WebSocket support for real-time processing updates


---

## Support & Contact

- **GitHub**: https://github.com/SBasu007/DocumentAnalysis
- **Deployed URL**: https://documentanalysis-3kvf.onrender.com

---

## Acknowledgments

- Google Generative AI (Gemini) for advanced NLP capabilities
- Google Cloud Vision API for OCR excellence
- Tesseract.js for open-source OCR support
- Render for cloud hosting infrastructure
