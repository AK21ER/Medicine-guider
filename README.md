🧠 Medicine Guide

AI-Powered Medicine Information & Guidance System

📌 Overview

Medicine Guide is an AI-powered web application designed to help users understand medicines in a simple, clear, and accessible way. The system allows users to upload an image of a medicine or provide its name, and then generates an easy-to-understand explanation about the medicine, including its purpose, usage guidance, precautions, and safety information.

The project focuses on improving medical awareness and accessibility, especially for people without a medical background, while promoting responsible and informed medicine usage.

🎯 Project Purpose

Many people take medicines without fully understanding:

What the medicine is used for

When and how it should be taken

Important precautions and possible side effects

Medicine Guide was built to bridge this knowledge gap by using AI to translate complex medical information into logical, human-friendly explanations that can be understood by a wide audience.

✨ Key Features

📷 Upload a medicine image for analysis

✍️ Analyze medicine information from text input

🧠 AI-generated explanations in simple language

💊 Usage guidance and safety considerations

⚠️ Highlights precautions and common side effects

🔐 Secure REST API architecture

⚙️ Scalable backend design

🏗️ System Architecture

Backend: Django + Django REST Framework

AI Integration: Google Gemini (Generative AI)

Database: SQLite (development) / PostgreSQL (production)

Frontend (Planned): Next.js

Version Control: Git & GitHub

🔄 Application Workflow

User uploads a medicine image or submits a medicine name

Backend processes the request and extracts relevant content

AI analyzes the medicine information

The system generates a structured and easy-to-understand explanation

Results are returned to the user via REST API

🧪 Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/medicine-guide.git
cd medicine-guide/backend

2️⃣ Create & Activate Virtual Environment
python -m venv venv


Windows (CMD / PowerShell):

venv\Scripts\activate


Git Bash:

source venv/Scripts/activate

3️⃣ Install Dependencies
pip install -r requirements.txt

4️⃣ Configure Environment Variables

Create a .env file or update settings.py:

GEMINI_API_KEY=your_google_gemini_api_key

5️⃣ Run Migrations
python manage.py makemigrations
python manage.py migrate

6️⃣ Start Development Server
python manage.py runserver


Open in browser:

http://127.0.0.1:8000/

📡 API Endpoints (Sample)
Method	Endpoint	Description
POST	/api/upload/	Upload medicine image or text
GET	/api/result/<id>/	Retrieve AI analysis result
⚠️ Medical Disclaimer

This application is intended for educational purposes only.
It does not replace professional medical advice, diagnosis, or treatment.
Users should always consult a qualified healthcare professional before taking any medication.

🚀 Future Enhancements

🔍 OCR integration for reading medicine labels from images

🌐 Multilingual support

🖼️ Improved image analysis

🧠 Enhanced medical safety validation

📱 Mobile-friendly frontend using Next.js

👨‍⚕️ Verified medical knowledge sources

👨‍💻 Author


rekik girma
Software Developer | AI & Web Applications
GitHub: https://github.com/ak21er

⭐ Acknowledgments

Google Gemini AI

Django & Django REST Framework

Open-source community
