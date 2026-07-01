# 🧠 Employee Wellness Interactive Dashboard

An interactive web application built with Flask and Plotly to analyze and present insights from the Employee Mental Health in Tech survey. This project transforms a raw dataset into a dynamic, presentation-ready dashboard designed to uncover key factors affecting employee wellness.

---

## 📋 Table of Contents

- [Overview](#overview)
- [How the Project Works](#how-the-project-works)
- [Architecture &amp; Data Flow](#architecture--data-flow)
- [Key Features](#key-features)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Setup and Installation](#setup-and-installation)
- [Usage Guide](#usage-guide)

---

## 🎯 Overview

This project is a data-driven web application that analyzes employee mental health survey data. It's structured as a **presentation-style dashboard** where different "presenters" (representing different roles like HR Generalist, Benefits Specialist, etc.) explore specific questions about employee wellness. The application uses interactive Plotly charts to visualize insights and answer 18 key research questions across 6 presentation topics.

---

## 🔄 How the Project Works

### **High-Level Flow**

1. **Data Loading**: The `analysis.py` module loads the cleaned CSV dataset (`cleaned_employee_data.csv`) when the module is imported
2. **User Navigation**: Users start at the homepage (`index.html`) which acts as a "presentation lobby"
3. **Route Handling**: Flask routes (`app.py`) handle requests for each presenter's dashboard
4. **Data Processing**: When a route is accessed, it calls specific analysis functions from `analysis.py`
5. **Chart Generation**: Analysis functions use Pandas to process data and Plotly to create interactive charts
6. **HTML Rendering**: Charts are converted to HTML and embedded in Jinja2 templates
7. **Frontend Display**: Bootstrap-styled pages with scroll animations display the visualizations

### **Detailed Component Breakdown**

#### **1. Backend (Flask Application - `app.py`)**

The Flask app serves as the web server and request handler:

- **Homepage Route (`/`)**: Renders `index.html` showing 6 presentation topic cards
- **Presenter Routes (`/presenter/1` through `/presenter/6`)**: Each route:
  - Calls 3 specific analysis functions from `analysis.py`
  - Converts Plotly figures to HTML strings
  - Passes chart HTML and metadata to `presenter_dashboard.html` template
- **Summary Route (`/summary`)**: Displays a comprehensive dashboard with KPIs and key charts

**Example Flow for Presenter 1:**

```python
@app.route('/presenter/1')
def presenter_1():
    # 1. Call analysis functions
    chart1, chart2 = an.plot_q1_demographics()
    chart3 = an.plot_q3_family_history()
  
    # 2. Convert to HTML
    chart1_html = chart1.to_html(full_html=False, include_plotlyjs='cdn')
  
    # 3. Render template with data
    return render_template('presenter_dashboard.html', ...)
```

#### **2. Data Analysis Module (`analysis.py`)**

This module contains all data processing and visualization logic:

- **Data Loading**: Loads `cleaned_employee_data.csv` once when the module is imported
- **Analysis Functions**: 18+ functions organized by presenter topic:
  - Each function uses Pandas for data manipulation (groupby, crosstab, value_counts)
  - Creates Plotly charts (bar, pie, histogram, subplots)
  - Returns Plotly figure objects
- **KPI Functions**: Calculate key metrics (treatment rate, family history %, etc.)
- **Theme Colors**: Defines a consistent color palette for all charts

**Example Analysis Function:**

```python
def plot_q8_work_interference_vs_treatment():
    # 1. Create cross-tabulation
    wi_dist = pd.crosstab(df['work_interfere'], df['treatment'], normalize='index').mul(100)
  
    # 2. Create Plotly chart
    fig = px.bar(wi_dist, x=wi_dist.index, y='Yes', ...)
  
    # 3. Return figure
    return fig
```

#### **3. Frontend Templates**

**Base Template (`layout.html`):**

- Provides the HTML structure (navbar, footer)
- Includes Bootstrap CSS/JS, Google Fonts, custom CSS
- Contains a content block that child templates extend

**Homepage (`index.html`):**

- Displays 6 cards, one for each presenter topic
- Each card links to its respective presenter route
- Uses Bootstrap grid system for responsive layout

**Presenter Dashboard (`presenter_dashboard.html`):**

- Reusable template that displays 3 charts per presenter
- Alternates chart placement (left/right) for visual variety
- Includes scroll-triggered fade-in animations
- Displays presenter name and 3 research questions

**Summary Dashboard (`summary_dashboard.html`):**

- Shows KPIs at the top
- Displays 5 key charts in a comprehensive layout
- Provides final insights and conclusions

#### **4. Static Assets**

**CSS (`static/css/style.css`):**

- Defines color palette using CSS variables
- Styles navbar, buttons, cards
- Implements fade-in animations
- Custom typography using Inter font

**JavaScript (`static/js/animations.js`):**

- Uses IntersectionObserver API to detect when elements enter viewport
- Adds 'active' class to trigger CSS animations
- Creates smooth scroll-based reveal effects

---

## 🏗️ Architecture & Data Flow

```
┌─────────────────┐
│   User Browser  │
└────────┬────────┘
         │
         │ HTTP Request (e.g., /presenter/1)
         ▼
┌─────────────────┐
│   Flask App     │  (app.py)
│   - Routes      │
│   - Template    │
│     Rendering   │
└────────┬────────┘
         │
         │ Calls analysis functions
         ▼
┌─────────────────┐
│  analysis.py    │
│  - Loads CSV    │
│  - Processes    │
│    with Pandas  │
│  - Creates      │
│    Plotly figs  │
└────────┬────────┘
         │
         │ Returns Plotly figures
         ▼
┌─────────────────┐
│   Flask App     │
│   - Converts    │
│     to HTML     │
│   - Renders     │
│     template    │
└────────┬────────┘
         │
         │ HTML Response
         ▼
┌─────────────────┐
│   User Browser  │
│   - Displays    │
│     charts      │
│   - Animations  │
└─────────────────┘
```

### **Data Processing Pipeline**

1. **CSV → DataFrame**: `pd.read_csv('cleaned_employee_data.csv')` loads data into a Pandas DataFrame
2. **Data Manipulation**: Functions use operations like:
   - `value_counts()`: Count occurrences
   - `crosstab()`: Create cross-tabulations
   - `groupby()`: Group and aggregate data
   - `normalize='index'`: Convert to percentages
3. **Visualization**: Plotly Express (`px`) or Graph Objects (`go`) create interactive charts
4. **HTML Conversion**: `fig.to_html()` converts Plotly figures to embeddable HTML
5. **Template Injection**: Jinja2 templates insert HTML into page structure

---

## ✨ Key Features

* **Interactive Visualizations**: Uses Plotly to create beautiful, responsive charts that allow for data exploration (zoom, pan, hover tooltips)
* **Presentation-Focused UI**: The user interface is designed as a "presentation lobby," with 6 distinct topics corresponding to different presenters
* **Dynamic Content**: Built with a Flask backend that processes data and serves insights dynamically
* **Staggered Animations**: Smooth, scroll-based animations to reveal insights and charts in a professional, engaging manner
* **Clean & Modern Design**: A custom style guide with a professional color palette and typography for a polished user experience
* **Responsive Design**: Bootstrap 5 ensures the dashboard works on desktop, tablet, and mobile devices

---

## 📁 Project Structure

```
employee_wellness_project/
├── app.py                      # Main Flask application (routes, template rendering)
├── analysis.py                 # Data analysis & Plotly chart generation functions
├── cleaned_employee_data.csv   # The cleaned, ready-to-use dataset
├── employee_wellness_dataset.csv  # Original raw dataset (if present)
├── requirements.txt            # Python package dependencies
├── README.md                   # This file
│
├── templates/                  # Jinja2 HTML templates
│   ├── layout.html             # Base template (navbar, footer, common structure)
│   ├── index.html              # Homepage / Presentation Lobby
│   ├── presenter_dashboard.html # Reusable dashboard template for each presenter
│   └── summary_dashboard.html  # Final summary dashboard with KPIs
│
└── static/                     # Static assets (CSS, JS, images)
    ├── css/
    │   └── style.css           # Custom styles, animations, color palette
    └── js/
        └── animations.js       # Scroll-triggered animation logic
```

### **File Responsibilities**

- **`app.py`**: Web server, routing, template rendering
- **`analysis.py`**: All data processing and visualization logic
- **`cleaned_employee_data.csv`**: Single source of truth for all analysis
- **`templates/`**: HTML structure and layout
- **`static/css/style.css`**: Visual styling and animations
- **`static/js/animations.js`**: Interactive scroll effects

---

## 🛠️ Technology Stack

* **Backend Framework**: Flask (Python web framework)
* **Data Processing**: Pandas (data manipulation and analysis)
* **Interactive Charting**: Plotly Express & Graph Objects (visualization library)
* **Frontend Framework**: Bootstrap 5 (responsive UI components)
* **Templating Engine**: Jinja2 (Flask's default template engine)
* **Frontend Styling**: Custom CSS with CSS variables
* **Animations**: JavaScript (IntersectionObserver API for scroll effects)
* **Fonts**: Google Fonts (Inter font family)

---

## 🚀 Setup and Installation Guide

Follow these steps to run the project on your local machine.

### **Prerequisites**

* Python 3.8 or higher
* pip (Python package installer)
* A web browser (Chrome, Firefox, Safari, Edge)

### **Installation Steps**

1. **Navigate to the project directory**:

   ```bash
   cd employee_wellness_project
   ```
2. **Create and activate a virtual environment** (Recommended):

   **On macOS / Linux:**

   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

   **On Windows:**

   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   ```
3. **Install the required dependencies**:

   If you have a `requirements.txt` file:

   ```bash
   pip install -r requirements.txt
   ```

   If not, install manually:

   ```bash
   pip install flask pandas plotly
   ```
4. **Run the Flask application**:

   ```bash
   python app.py
   ```
5. **Access the application**:

   * Once the server is running, you will see a message in the terminal like:
     ```
     * Running on http://127.0.0.1:5000
     * Debug mode: on
     ```
   * Open your web browser and navigate to `http://127.0.0.1:5000` to see the application live.

---

## 📖 Usage Guide

### **Navigating the Dashboard**

1. **Homepage**: Start at the homepage to see all 6 presentation topics
2. **Presenter Pages**: Click any card to view that presenter's 3 research questions and visualizations
3. **Summary Dashboard**: Access the comprehensive summary from the navbar
4. **Navigation**: Use the navbar to return to presentations or summary at any time

### **The 6 Presenters & Their Questions**

1. **The HR Generalist**: Demographics, workplace landscape, family history baseline
2. **The Benefits Specialist**: Formal support systems, care options awareness, leave accessibility
3. **The Lead Analyst**: Treatment rates, family history impact, work interference, gender disparities
4. **The Culture Officer**: Mental vs. physical health stigma, fear of consequences, trust circles
5. **The Workplace Environment Analyst**: Seriousness perception, witnessed consequences, impact on treatment
6. **The Modern Workplace Strategist**: Remote work effects, leave accessibility, top summary factors

### **Interacting with Charts**

- **Hover**: Move your mouse over chart elements to see detailed tooltips
- **Zoom**: Click and drag to zoom into specific areas (on supported chart types)
- **Pan**: Click and drag to pan around zoomed charts
- **Reset**: Double-click to reset zoom/pan
- **Legend**: Click legend items to show/hide data series

---

## 🔍 Understanding the Data

The project analyzes the **Employee Mental Health in Tech Survey** dataset, which contains responses about:

- Demographics (age, gender)
- Workplace characteristics (company size, tech company status, remote work)
- Mental health history (family history, treatment seeking)
- Workplace support (benefits, wellness programs, leave policies)
- Perceptions and fears (stigma, consequences, trust)
- Work interference and observed consequences

All analysis functions in `analysis.py` work with this cleaned dataset to answer specific research questions and generate insights.

---

## 🎨 Customization

### **Changing Colors**

Edit `static/css/style.css` to modify the CSS variables:

```css
:root {
    --primary-accent: #38B2AC;  /* Change this for primary color */
    --primary-text: #2d3748;     /* Change this for text color */
}
```

Or edit `analysis.py` to change the `THEME_COLORS` dictionary for chart colors.

### **Adding New Charts**

1. Create a new function in `analysis.py` following the existing pattern
2. Add a new route in `app.py` that calls your function
3. Update the template to display the new chart

### **Modifying Animations**

Edit `static/js/animations.js` to change scroll behavior, or modify CSS animations in `static/css/style.css`.

---

## 📝 Notes

- The application runs in debug mode by default (useful for development)
- Charts are loaded from Plotly's CDN for optimal performance
- All data processing happens server-side; charts are pre-rendered
- The dataset should be cleaned before use (hence `cleaned_employee_data.csv`)

---

## 🤝 Contributing

This is a data analysis project for exploring employee wellness insights. Feel free to extend it with additional analysis, visualizations, or features!

---

## 📄 License

This project is part of a data analysis course/assignment (Group 6 - EDA Project).

---

**Built with ❤️ using Flask, Pandas, and Plotly**
