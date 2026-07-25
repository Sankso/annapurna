# Annapurna Food Delivery Chatbot

**Repository:** [https://github.com/Sankso/annapurna](https://github.com/Sankso/annapurna)

https://github.com/user-attachments/assets/198aa89f-d1a4-4bfb-8d4c-23084ff14715


Developed an intelligent **food delivery chatbot** leveraging **Dialogflow** for natural language processing (NLP) and user interactions. This project covers the fundamentals of Dialogflow, including:

- **Intents**
- **Entities**
- **Contexts**

These components were used to enhance user engagement in the food delivery domain. The project also involved building a robust **backend using Python and FastAPI** to manage requests and responses efficiently.

Interactions with a **MySQL database** were implemented to enable dynamic data storage and retrieval, providing personalized user experiences such as order tracking and menu browsing.

This project provided practical experience in:
- Integrating **NLP** with backend technologies.
- Managing database interactions effectively.

---

## Directory Structure
backend: Contains Python FastAPI backend code
db: Contains the dump of the database. You need to import this into your MySQL DB using the MySQL Workbench tool.
dialogflow_assets: Contains training phrases, intents, and other Dialogflow-related assets.
frontend: Website code

---

## Running the FastAPI Backend Server

To start the backend server:

1. Open your command prompt and navigate to the `backend` directory.
2. Run the following command:
   ```bash
   uvicorn main:app --reload
## LocalTunnel for Webhook Testing

If you need to expose your FastAPI server to the internet for Dialogflow webhook integration, you can use **localtunnel** (an easier alternative to ngrok).

### Steps to Set Up localtunnel:

1. Make sure you have Node.js installed.
2. Open a command prompt and run the following command to start the tunnel:
   ```bash
   npx localtunnel --port 8000
   ```
3. This will generate a public URL (e.g. `https://lucky-star-123.loca.lt`). Paste this URL into the Dialogflow Console under **Fulfillment** -> **Webhook**.

> **Note:** Localtunnel has a security confirmation screen for browsers. When you visit the URL directly in your browser, it will ask for your IP to continue. However, backend webhooks from Dialogflow are tunnelled automatically and bypass this screen.


## Features

- **Natural Language Processing (NLP)**: The chatbot uses Dialogflow to understand user inputs and handle various intents related to food delivery.
- **FastAPI Backend**: A Python-based backend that processes incoming requests from the chatbot and returns appropriate responses.
- **MySQL Integration**: Dynamic data storage and retrieval are handled using MySQL, enabling features like order tracking and menu browsing.

---

## Key Technologies

- **Dialogflow**: For natural language processing and handling user intents.
- **FastAPI**: For building a high-performance backend.
- **MySQL**: For database management.
- **React.js**: For building interactive UI components (menu display, order tracker).
- **Next.js**: For server-side rendering, file-based routing, and API routes.
- **localtunnel**: For exposing the local server to the internet for development and testing.

---

## Running the Next.js Frontend

1. Make sure the FastAPI backend is running (`uvicorn main:app --reload`).
2. Open a new terminal, navigate to the `frontend` directory, and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Future Improvements

- **Enhancing the NLP model**: Improve the chatbot's ability to understand complex user queries by adding more training data and refining intents.
- **Adding more functionalities**: Implement additional user features, such as payment processing or location-based services.
- **Improving database optimization**: Optimize the MySQL queries to handle larger datasets and more complex operations.
