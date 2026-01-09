# Job Scheduler & Automation System

A full-stack web application for managing background tasks and job automation. Built with React.js, this system allows users to create, track, and manage jobs with real-time status updates and webhook integrations.

## 🚀 Features

- **Job Creation**: Create jobs with custom task names, JSON payloads, and priority levels
- **Real-time Job Tracking**: Monitor job status (pending, running, completed)
- **Priority Management**: Organize jobs by priority (Low, Medium, High)
- **Job Dashboard**: View all jobs in a clean, filterable table interface
- **Job Details View**: Inspect complete job information including payload data
- **Webhook Integration**: Automatic webhook triggers when jobs complete
- **Webhook Logs**: Track all webhook events with timestamps and payloads
- **Local Storage**: Persistent data storage across browser sessions
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile
- **Filter & Search**: Filter jobs by status and priority

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Features Implemented](#features-implemented)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## 🛠️ Tech Stack

### Frontend
- **React.js** (Next.js preferred but vanilla React used)
- **CSS3** with modern styling
- **Responsive Design** (Mobile-first approach)

### Backend
- **Node.js** with Express.js (or Fastify)
- **REST APIs** for job management

### Database
- **MySQL** (or SQLite for development)
- Jobs table with proper schema design

### Optional Technologies
- **TypeScript** for type safety
- **Prisma/Sequelize** for ORM
- **Docker** for containerization

## 📦 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL database (optional for full implementation)

### Installation

1. **Clone the repository**
```bash
