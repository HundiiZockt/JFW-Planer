<<<<<<< HEAD
# Basis-Image
FROM python:3.12-slim

# Arbeitsverzeichnis
WORKDIR /app

# Backend-Abhängigkeiten installieren
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Node für Frontend installieren
RUN apt-get update && apt-get install -y nodejs npm && rm -rf /var/lib/apt/lists/*

# Code kopieren
COPY backend ./backend
COPY frontend ./frontend

# Frontend bauen
WORKDIR /app/frontend
RUN npm install && npm run build

# Backend starten
WORKDIR /app/backend
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
=======
# Basis-Image
FROM python:3.12-slim

# Arbeitsverzeichnis
WORKDIR /app

# Backend-Abhängigkeiten installieren
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Node für Frontend installieren
RUN apt-get update && apt-get install -y nodejs npm && rm -rf /var/lib/apt/lists/*

# Code kopieren
COPY backend ./backend
COPY frontend ./frontend

# Frontend bauen
WORKDIR /app/frontend
RUN npm install && npm run build

# Backend starten
WORKDIR /app/backend
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
>>>>>>> 2af7cd7e6bb9dedae6b6e1a75385d3ecae522435
