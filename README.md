# Sachin Thakur — AI/Python Developer Portfolio

A modern, responsive personal portfolio showcasing my experience, AI projects, technical skills, education, certifications, résumé, and GitHub work.

## Live Portfolio

[View Live Portfolio](https://sachin-ai-portfolio.sachinthakur0174.chatgpt.site)

## About Me

I am an AI/Python Developer with hands-on industry experience building document-intelligence workflows, AI agents, Retrieval-Augmented Generation pipelines, workflow automation systems, and enterprise AI integrations.

My focus is on developing practical, scalable, and production-ready AI applications using Python, FastAPI, Large Language Models, LangGraph, OCR, and vector-search technologies.

## Portfolio Features

- Modern, responsive one-page design
- AI and Python-focused professional introduction
- Featured AI project showcases
- Direct links to GitHub repositories
- Technical skills and development capabilities
- Professional experience timeline
- Education and certifications
- Downloadable résumé
- Email, phone, GitHub, and LinkedIn links
- Accessible navigation
- Mobile, tablet, and desktop support
- Reduced-motion accessibility support

## Featured Projects

### 1. Enterprise AI Operations Copilot

A full-stack enterprise AI assistant for knowledge retrieval, document-based question answering, and workflow automation.

**Key features:**

- Hybrid RAG using FAISS and BM25
- MiniLM embeddings
- Source-grounded responses with page citations
- LangGraph-based query planning
- Employee and leave-management tools
- Document operations and utility functions
- Persistent SQLite conversation memory
- Streamlit frontend and FastAPI backend
- Deployment using Streamlit Cloud and Render

**Technologies:** Python, FastAPI, Streamlit, LangGraph, Groq, FAISS, BM25, MiniLM and SQLite

[View Repository](https://github.com/Sachin2533/enterprise-ai-operations-copilot)

### 2. Document Intelligence System

An AI-powered document-processing system developed for extracting structured information from invoices, résumés, and business cards.

**Key features:**

- OCR-based document extraction
- Local LLM processing using Ollama
- Support for Phi-3 and Llama 3.2
- Validated JSON output using Pydantic
- FastAPI-based processing pipeline
- Approximately 70% reduction in manual data entry

**Technologies:** Python, FastAPI, PaddleOCR, Ollama, Phi-3, Llama 3.2 and Pydantic

### 3. Productivity Insights System

A multimodal AI system that classifies screen activity as productive or non-productive.

**Key features:**

- OCR-based text extraction
- CLIP-based visual-intent detection
- Qwen LLM contextual reasoning
- Human-readable classification explanations
- Approximately 35–40% reduction in manual activity-review effort during controlled testing

**Technologies:** Python, PaddleOCR, CLIP, Qwen LLM and Pandas

[View Repository](https://github.com/Sachin2533/ai-imagescan-productivity)

## Technical Skills

### Generative AI

- Large Language Models
- AI Agents
- Retrieval-Augmented Generation
- Model Context Protocol
- LangGraph
- LangChain
- Prompt Engineering
- Embeddings
- Hugging Face

### Programming Languages

- Python
- SQL
- Java
- C++

### Backend and APIs

- FastAPI
- Streamlit
- REST APIs

### AI and Machine Learning

- PaddleOCR
- CLIP
- Scikit-learn
- Pandas
- NumPy

### Databases and Search

- SQLite
- MySQL
- FAISS
- Pinecone
- BM25

### Developer Tools

- Git
- GitHub
- VS Code
- Ollama
- Groq
- Render
- Streamlit Cloud

## Technology Stack

The portfolio website is built with:

- React
- Next.js
- TypeScript
- Vinext
- Tailwind CSS
- Custom responsive CSS
- Cloudflare-compatible deployment

## Project Structure

```text
sachin-ai-portfolio/
├── app/
│   ├── page.tsx          # Portfolio content and components
│   ├── globals.css       # Complete responsive styling
│   ├── layout.tsx        # Page metadata and root layout
│   └── chatgpt-auth.ts   # Optional authentication helpers
├── public/
│   ├── sachin-thakur-resume.pdf
│   └── favicon.svg
├── scripts/              # Build and validation scripts
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
