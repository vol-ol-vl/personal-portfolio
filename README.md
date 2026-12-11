# Personal Portfolio

\<p align="center"> \*\*Frontend Developer Portfolio\*\* \<br /> A personal portfolio built with React and TypeScript to showcase frontend skills, projects, and practical experience with modern React tools. \</p>

\<p align="center"> \<img src="[https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)" alt="React 19" /> \<img src="[https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)" alt="TypeScript" /> \<img src="[https://img.shields.io/badge/Redux_Toolkit-2.13-764ABC?logo=redux&logoColor=white](https://img.shields.io/badge/Redux_Toolkit-2.13-764ABC?logo=redux&logoColor=white)" alt="Redux Toolkit" /> \<img src="[https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)" alt="Vite" /> \</p>

## Preview

|       Home       |  Projects  |
| :--------------: | :--------: |
|                  |            |
| **Technologies** | **Skills** |
|                  |            |

## About

This portfolio presents my frontend development skills, selected projects, and experience.

The application also serves as a practical space for exploring React concepts and comparing different approaches to state management and form handling.

## Features

- Personal introduction and professional profile.
- Projects showcase.
- Technologies and skills overview.
- Light and dark themes.
- Skills management with search, filtering, and sorting.
- URL synchronization for skill filters.
- Adding, editing, and deleting skills.
- Two state management approaches: Redux Toolkit and Context API.
- Form validation with React Hook Form and Zod.
- Custom React hooks.

## Tech Stack

**Core**

- React 19
- TypeScript
- Vite
- React Router

**State Management**

- Redux Toolkit
- RTK Query
- React Redux
- Context API

**Forms & Validation**

- React Hook Form
- Zod
- @hookform/resolvers

**Other Tools**

- CSS
- JSON Server

## Application Structure

| Route              | Description                                           |
| ------------------ | ----------------------------------------------------- |
| `/`                | Home page with introduction and profile               |
| `/projects`        | Projects showcase                                     |
| `/technologies`    | Technologies and skills overview                      |
| `/skills`          | Skills management using Redux Toolkit and RTK Query   |
| `/skills-context`  | Alternative skills implementation using Context API   |
| `/contact`         | Contact information                                   |
| `/form-validation` | Form validation example using React Hook Form and Zod |

## State Management

The project includes two implementations of skills management:

- **Redux Toolkit + RTK Query** — server data fetching, caching, and CRUD operations.
- **Context API + useReducer** — an alternative approach to managing application state.

These implementations make it possible to compare different state management patterns in React.

## Project Structure

```text
src/
├── assets/                 # Images and other assets
├── components/
│   ├── forms/              # Forms and validation
│   ├── layout/             # Header, Footer, Layout
│   └── sections/           # Page sections and UI components
├── context/
│   ├── skills/             # Skills Context API
│   └── theme/              # Theme context and provider
├── data/                   # Initial data and profile information
├── hooks/                  # Custom React hooks
├── pages/                  # Application pages
├── store/
│   ├── api/                # RTK Query API
│   ├── hooks.ts            # Typed Redux hooks
│   ├── skillsSlice.ts      # Skills slice
│   └── store.ts            # Redux store
├── types/                  # TypeScript types
└── utils/                  # Utility functions
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/vol-ol-vl/personal-portfolio.git
cd personal-portfolio
```

Install dependencies:

```bash
npm install
```

### Run the application

Start the JSON Server in a separate terminal:

```bash
npm run server
```

Start the Vite development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build

Create a production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

---

\<p align="center">
&#x20; Built with React, TypeScript, and curiosity.
\</p>
