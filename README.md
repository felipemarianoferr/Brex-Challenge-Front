# Brex Challenge - Spend Management Solution

A modern, professional spend management solution with drag-and-drop CSV upload, real-time filtering, and comprehensive transaction analysis.

## Features

- 🎯 **Drag & Drop CSV Upload** - Intuitive file upload interface
- 📊 **Real-time Data Filtering** - Filter by date, payment method, department, expense type, vendor, and amount range
- 📈 **Summary Statistics** - Instant insights with total amounts, transaction counts, and averages
- 🎨 **Modern UI** - Clean, technological design with glass morphism effects
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🔄 **Interactive Data Table** - Sortable columns with pagination

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- PapaParse (CSV parsing)
- Lucide React (Icons)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

1. Start the development server
2. Drag and drop your CSV file or click to browse
3. Once uploaded, the dashboard will display your data
4. Use the filter panel to refine your results
5. Click column headers to sort the data

## CSV Format

The application expects CSV files with the following columns (or similar):
- transaction_id
- amount
- currency
- datetime
- payment_method
- vendor_name
- department
- expense_type
- expense_name
- And other relevant transaction fields

## Project Structure

```
src/
  ├── components/
  │   ├── LandingPage.jsx    # Initial upload page
  │   ├── Dashboard.jsx      # Main dashboard with filters
  │   ├── FilterPanel.jsx    # Filter controls
  │   └── DataTable.jsx      # Data display table
  ├── App.jsx               # Main app component
  ├── main.jsx              # Entry point
  └── index.css             # Global styles
```