# 🌍 World Atlas

**World Atlas** is a responsive country exploration web application built with React. It allows users to explore countries around the world, search for specific countries, sort country listings alphabetically, and view detailed information about individual countries.

## ✨ Features

- 🌎 **Explore Countries** – Browse country information from around the world.
- 🔍 **Search Countries** – Find countries by their names.
- ↕️ **Alphabetical Sorting** – Sort countries in ascending and descending order.
- 📄 **Country Details** – View detailed information about individual countries.
- 🔄 **API Integration** – Fetch country data dynamically using Axios.
- 📱 **Responsive Design** – Optimized for desktop, tablet, and mobile devices.
- 🌙 **Dark Theme** – Clean and modern dark-themed interface.
- ⚠️ **Error Handling** – Dedicated error page for invalid routes and application errors.

## 🛠️ Technologies Used

- **React** – Building reusable UI components.
- **JavaScript (ES6+)** – Application logic and functionality.
- **React Router DOM** – Client-side navigation and routing.
- **Axios** – Handling HTTP requests and API integration.
- **CSS3** – Styling and responsive layouts.
- **Vite** – Development server and build tool.
- **REST Countries API** – Fetching country information.

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/JainishaPatel/World-Atlas.git
```

**2. Navigate to the project directory**

```bash
cd world-atlas
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory:

```env
VITE_API_KEY=your_api_key
```

Replace `your_api_key` with your REST Countries API key. Make sure the variable name matches your Axios configuration.

**5. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore the application.

## 🌐 API Reference

This project uses the **REST Countries API (v5)** to retrieve country information.

- **API Base URL:** `https://api.restcountries.com/countries/v5`
- **Official Documentation:** https://restcountries.com/docs/countries

The API provides information such as:

- Country names
- Flags
- Capitals
- Population
- Regions
- Languages
- Currencies
- Other country-related information

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building reusable and maintainable React components.
- Managing application state using React Hooks.
- Fetching and handling API data with Axios.
- Implementing search and sorting functionality.
- Working with dynamic routes using React Router DOM.
- Passing data between components using props.
- Handling loading states and application errors.
- Creating responsive user interfaces using CSS3.
- Organizing a React application into reusable modules.

## 📸 Screenshots

### 🏠 Home Page

![Home Page](./world-atlas/screenshots/homePage.png)

### 🌍 Country Pages

![Country Page 1](./world-atlas/screenshots/countryPage_1.png)
![Country Page 2](./world-atlas/screenshots/countryPage_2.png)

### 🇮🇳 Country Details – India

![India Details](./world-atlas/screenshots/CountryDetailsPageIndia.png)

### 🇯🇵 Country Details – Japan

![Japan Details](./world-atlas/screenshots/countryDetailsPageJapan.png)

### ℹ️ About Page

![About Page](./world-atlas/screenshots/aboutPage.png)

### 📞 Contact Page

![Contact Page](./world-atlas/screenshots/contactPage.png)

### ⚠️ Error Page

![Error Page](./world-atlas/screenshots/errorPage.png)

### 🔻 Footer

![Footer](./world-atlas/screenshots/footer.png)

## 👩‍💻 Author

**Jainisha Patel**

- GitHub: [@JainishaPatel](https://github.com/JainishaPatel)
