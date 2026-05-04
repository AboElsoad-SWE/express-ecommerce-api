# Express Ecommerce API

A production-ready RESTful API and web application built with Node.js, Express, TypeScript, and MongoDB.

## Features
- **MVC Architecture:** Clean separation of concerns (Models, Views, Controllers, Services).
- **TypeScript:** Fully typed for better developer experience and reliability.
- **MongoDB & Mongoose:** NoSQL database integration for flexible data storage.
- **Environment Configuration:** Secure configuration using `.env` variables.
- **EJS Templating:** Server-side rendering for the user interface.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory with your MongoDB connection string:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster...
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Project Structure
- `/src/controllers` - Route controllers
- `/src/services` - Business logic
- `/src/models` - Mongoose schemas
- `/src/views` - EJS templates
- `/src/public` - Static assets
