# OLinsure Voice Agent – Client-Side Dashboard

## Project Overview
The OLinsure Voice Agent Dashboard is a client-side web application built to manage insurance leads and monitor AI-driven voice agent calls. The dashboard enables users to upload and validate leads, view historical call logs, inspect call transcripts, and listen to call recordings — all through a clean, responsive React-based interface.

This phase of the project focuses **only on the frontend**. Data is fetched from mock REST endpoints and no backend integration is included yet.

---

## Core Features

### Lead Upload Module
- Upload leads using **CSV or Excel** files
- Manual lead entry support
- CSV/Excel parsing using **PapaParse** and **xlsx**
- Upload progress indicator
- Field-level validation with error messages
- Downloadable CSV template for lead uploads
- Parsed leads displayed in a sortable and paginated table

### Call Logs Viewer
- View historical call logs in a searchable table
- Displayed fields include:
  - Lead Name
  - Phone Number
  - Call Time
  - Call Duration
  - Call Status
- Click a row to open a detail drawer or modal with:
  - Scrollable transcript viewer
  - Audio player for call recording playback

### UI / UX
- Single Page Application using **React Router**
- Fully responsive layout
- Dark and light mode support
- Modern, clean UI suitable for operational dashboards
- Accessible components and mobile-friendly design

---

## Tech Stack
- **React** (Functional Components)
- **TypeScript**
- **Vite** (Project scaffolding)
- **Material UI (MUI v6)** or **Tailwind CSS**
- **React Router**
- **PapaParse / xlsx** for file parsing
- **MUI DataGrid / React Table** for tabular views
- **HTML5 Audio / react-h5-audio-player**

---


---

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation 
```bash
npm install
```
###Running the application
```bash
npm run dev
```
