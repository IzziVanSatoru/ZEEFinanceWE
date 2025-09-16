# ZEEFinanceWE Dashboard Documentation

## Overview
ZEEFinanceWE is a modern finance dashboard built with React and Supabase. It allows users to track income, expenses, and overall balance in real-time. The dashboard also includes a smart chatbot powered by Gemini API, designed specifically to interact with the dashboard data.

## Features

- **Expense Tracking**: Add, delete, and view income and expense transactions.
- **Balance Summary**: Automatically calculates total income, total expense, and current balance.
- **Transaction History**: Displays a chronological list of all transactions.
- **Smart Chatbot**: A Gemini-powered chatbot that:
  - Provides summaries and insights of transactions.
  - Suggests table structures and pivot tables for advanced analytics.
  - Responds only to dashboard-related queries.
- **Optimistic UI**: Updates UI immediately on user actions like deleting transactions.
- **Responsive Design**: Works on desktop and mobile screens.

## Technologies Used
- React (with Hooks)
- Supabase (PostgreSQL backend)
- TailwindCSS for styling
- Gemini API for chatbot integration

## Environment Variables
- `VITE_GEMINI_API_KEY`: API key for Gemini chatbot.

## Usage
1. Clone the repository.
2. Install dependencies with `npm install` or `yarn`.
3. Set up `.env` with the Gemini API key.
4. Run the app with `npm run dev`.
5. Interact with the dashboard and chatbot.

## Chatbot Usage
- Type queries related to dashboard transactions, such as:
  - "Show summary of transactions"
  - "Create a pivot table for expenses"
  - "Provide insights for income and expenses"
- The chatbot responds only to relevant dashboard queries.

## Note
This dashboard focuses strictly on transaction management and insights. The chatbot will not respond to unrelated topics.

---
**Author:** Zee
**Version:** 1.0