# Resume Screener

Resume Screener is a modern, React-based web application designed to evaluate resumes against job descriptions. It helps recruiters and job seekers instantly analyze how well a candidate's resume matches a specific role using fast keyword matching. 

*(Note: The application has built-in capability for advanced AI analysis using OpenAI, but this feature is currently commented out in the codebase and can be easily enabled once an API key is available.)*

## 🚀 Features

*   **PDF Resume Parsing:** Upload candidate resumes in PDF format. The app automatically extracts text for analysis.
*   **Keyword Matching:** Fast, local analysis that checks for keyword overlaps between the job description and the resume to calculate a fit score.
*   **Modern UI:** A beautiful, responsive interface built with React, featuring glassmorphism elements, animations, and icons from Lucide React.
*   **Side-by-Side Results:** View the evaluation results alongside the original PDF resume for easy reference.
*   **AI-Ready:** The codebase includes an advanced AI mode leveraging OpenAI's API to perform deep semantic matching. It is currently disabled but can be uncommented in `src/App.tsx` when needed.

## 🛠️ Technologies Used

*   **Frontend Framework:** React 19 + TypeScript
*   **Build Tool:** Vite
*   **PDF Processing:** `react-pdf` and `pdfjs-dist`
*   **Icons:** `lucide-react`
*   **AI Integration:** OpenAI API Structure (Currently disabled)

## 📦 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm or yarn

### Installation

1.  Clone the repository and navigate to the project directory:
    ```bash
    cd "Resume-Screener"
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to the URL provided in the terminal (usually `http://localhost:5173`).

## 💡 Usage

1.  **Enter Job Description:** Paste the complete job description into the designated text area.
2.  **Upload Resume:** Click to upload a candidate's resume in `.pdf` format.
3.  **Evaluate:** Click the "Evaluate Fit" button to generate the standard keyword analysis.
4.  **Review Results:** The app will display an overall fit score and a breakdown of matched vs. missing keywords based on the job description.

## 📜 License

This project is open-source and available under the MIT License.
