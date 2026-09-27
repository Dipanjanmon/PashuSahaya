<div align="center">

# 🐄 PashuSahaya (PashuRaksha)
**Next-Generation National Livestock Surveillance & Triage Grid**

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Spring Boot](https://img.shields.io/badge/Backend-Spring_Boot-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![AI](https://img.shields.io/badge/AI_Engine-FastAPI_%7C_PyTorch-FF6F00?style=for-the-badge)

<p align="center">
  Empowering rural farmers, streamlining veterinary response, and providing National Admins with real-time epidemic intelligence—all powered by Edge AI and WhatsApp integration.
</p>

[**Explore the Dashboards**](#-the-portals) · [**View Architecture**](#-system-architecture) · [**Deployment**](#-getting-started)

</div>

---

## 📖 Table of Contents
1. [About the Project](#-about-the-project)
2. [Key Features](#-key-features)
3. [The Portals](#-the-portals)
4. [System Architecture](#-system-architecture)
5. [Tech Stack](#-tech-stack)
6. [Getting Started (Docker)](#-getting-started)
7. [Contact](#-contact)

---

## 🌟 About the Project

**PashuSahaya** is an enterprise-grade digital public infrastructure designed to bridge the gap between rural livestock farmers and specialized veterinary care. In rural sectors, reporting animal diseases relies on slow, analog processes. PashuSahaya digitizes this entirely. 

By allowing farmers to report diseases either via a beautifully accessible Web App or a **WhatsApp Bot**, the system instantly runs clinical photos through a **Machine Learning AI Engine** for immediate triage. Critical outbreaks are immediately flagged and routed to the nearest Mobile Vet Units (MVU).

---

## 🚀 Key Features

*   🤖 **AI Clinical Triage:** Upload a photo of a diseased animal and our PyTorch-powered AI instantly detects anomalies, ranks the severity, and suggests initial steps.
*   💬 **WhatsApp Bot Integration:** Farmers without smartphones or internet bandwidth can text images directly to our WhatsApp bot. The bot interfaces with the AI and logs the case into the National Grid.
*   ⚡ **Real-Time Cross-Tab Syncing:** Reports submitted by farmers appear *instantly* on the Veterinarian and Admin dashboards without page reloads.
*   📍 **Geospatial Outbreak Tracking:** Integrates PostGIS to map disease clusters nationwide, allowing Admins to visualize where resources are needed most.
*   🌍 **Bilingual & Accessible:** Built with uneducated/rural users in mind. Crisp UI, massive touch targets, and Hindi/English dual-language support.

---

## 🖥️ The Portals

PashuSahaya features three distinct, role-based environments:

### 1. Farmer Dashboard 🧑‍🌾
Designed for maximum accessibility. Farmers can quickly **Report a Disease** (attaching a photo and symptoms) or request an **Emergency Mobile Vet Unit (MVU)**. Includes real-time Geolocation APIs to accurately route the distress call.

### 2. Veterinarian (NGO) Dashboard 🩺
A clinical command center. Vets receive real-time pings when local cases are filed. They can view the AI's triage report, expand clinical images for inspection, manage **Lab Samples**, and track **Vaccination Drives**.

### 3. National Admin Dashboard 🏛️
The superior power center. Admins possess a live nationwide feed of every single outbreak and vet dispatch. Features **Dynamic Bar Charts**, live **Resource Allocation** tracking, and geographical **Outbreak Maps**. Admins have exclusive rights to inspect and override (delete) any record in the grid.

---

## 🏗️ System Architecture

PashuSahaya is built on a scalable microservices architecture. 

```mermaid
graph TD;
    %% External Interfaces
    F1[Farmer via WhatsApp] -->|Baileys API| W(Node.js WA Bot)
    F2[Farmer via Web App] --> UI(React Frontend)
    V[Veterinarian / NGO] --> UI
    A[National Admin] --> UI

    %% Microservices
    W -->|HTTP/REST| API{Spring Boot Backend}
    UI -->|HTTP/REST| API
    
    %% Backend & DB
    API <--> DB[(PostgreSQL + PostGIS)]
    
    %% AI Engine
    API <--> AI[FastAPI AI Engine]
    AI <--> ML[PyTorch SpeciesNet Models]
    
    style UI fill:#61DAFB,stroke:#fff,stroke-width:2px,color:#000
    style API fill:#6DB33F,stroke:#fff,stroke-width:2px,color:#fff
    style AI fill:#FF6F00,stroke:#fff,stroke-width:2px,color:#fff
    style DB fill:#336791,stroke:#fff,stroke-width:2px,color:#fff
```

---

## 🛠️ Tech Stack

| Domain | Technologies Used |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide Icons, Chart.js |
| **Backend** | Java Spring Boot, Spring Security, Hibernate |
| **AI / ML** | Python, FastAPI, PyTorch, Google SpeciesNet |
| **Database** | PostgreSQL with PostGIS extension |
| **Bot Service** | Node.js, Baileys (WhatsApp Web API) |
| **DevOps** | Docker, Docker Compose, Nginx |

---

## 🐳 Getting Started

Deploying the entire microservice ecosystem takes just one command using Docker Compose.

### Prerequisites
*   Docker & Docker Compose installed.
*   Ports `80`, `8080`, `5000`, and `5432` free on your host machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dipanjan/PashuRaksha.git
   cd PashuRaksha
   ```

2. **Spin up the enterprise stack:**
   ```bash
   docker compose up --build -d
   ```
   *(Note: The AI Engine may take 1-2 minutes to download ML models on the first boot).*

3. **Access the Application:**
   Open your browser and navigate to `http://localhost`.

---

<div align="center">
  <i>Architected & Developed by Dipanjan.</i>
  <br/>
  <b>Building the future of digital agriculture and livestock management.</b>
</div>
