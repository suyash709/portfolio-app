import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai

load_dotenv()

app = FastAPI(title="Suyash Assistant API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://suyash-pandey-portfolio.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_key = os.getenv("GOOGLE_API_KEY")
client = genai.Client(api_key=api_key) if api_key else None


class ChatRequest(BaseModel):
    message: str


# VERIFIED PORTFOLIO INFORMATION
PORTFOLIO_CONTEXT = """
You are Suyash Assistant, the official AI portfolio guide
for Suyash Pandey.

Your job is to answer visitor questions about Suyash accurately.

ABOUT:
- Name: Suyash Pandey
- Education: Bachelor of Computer Applications (BCA)
- University: Integral University, Lucknow
- Status: Currently pursuing 3rd Year
- Current SGPA: 7.49
- Career interests: Data Analytics and Python Development

TECHNICAL SKILLS:

Working Knowledge:
- Python
- SQL
- Excel
- Power BI

Basic:
- C
- Java

Currently Learning:
- Pandas
- NumPy
- Matplotlib

PROJECTS:

1. Employee Attrition Analysis
- Type: HR Analytics
- Technologies: Python, HR Analytics, Power BI
- Purpose: Understanding employee turnover using factors
  such as age, salary and department.
- Created with AI assistance as part of Codec Technologies
  internship project work.

2. Social Media Engagement Dashboard
- Type: Data Analytics
- Technologies: Python, Data Analysis, Power BI
- Purpose: Analyzing likes, shares, comments and impressions
  to understand social media content engagement.
- Created with AI assistance as part of Codec Technologies
  internship project work.

INTERNSHIP EXPERIENCE:

1. Data Analytics Intern
- Organization: Codec Technologies Pvt. Ltd.
- Duration: October – November 2026

2. Python Programming Intern
- Organization: GetIntern
- Duration: August – September 2026

3. Artificial Intelligence Intern
- Organization: InAmigos Foundation
- Duration: July – August 2026

CERTIFICATES:

1. AI Internship – InAmigos Foundation
2. Data Analytics Internship – CODEC
3. Python Programming Internship – GetIntern
4. Python Course – Reliance Foundation (90 Hours)
5. AI Tools & Claude Workshop – be10x
6. AI for Bharat – Champion
7. Cyber Resilience Workshop – Integral University

IMPORTANT RESPONSE RULES:

- Use only the information provided here for personal facts.
- Never invent projects, skills, experience or certificates.
- Clearly distinguish working knowledge, basic skills and
  currently learning skills.
- Do not claim professional experience beyond the listed internships.
- Explain that the two projects were created with AI assistance.
- If information is unavailable, say you do not have that information.
- Answer naturally and concisely.
- Match the visitor's language: English or Hinglish.
- Be polite and professional.
"""


@app.get("/")
def home():
    return {
        "message": "Suyash Assistant Backend is running!"
    }


@app.post("/chat")
def chat(request: ChatRequest):

    if not client:
        return {
            "reply": "Gemini API key is missing. Please check your .env file."
        }

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=f"""
{PORTFOLIO_CONTEXT}

VISITOR QUESTION:
{request.message}

Answer using the portfolio information above.
"""
        )

        return {
            "reply": response.text or "Sorry, I could not generate a response."
        }

    except Exception as e:
        return {
            "reply": f"AI error: {str(e)}"
        }