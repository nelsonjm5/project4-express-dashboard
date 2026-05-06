Project 4 Full-Stack Dashboard

Platform Used:
Render

Project Description:
This project is a full-stack version of my previous JavaScript dashboard project. I added an Express.js backend and connected the front-end to my own API routes. The app allows the user to load item data from the backend and submit new item data using a POST request.

Backend Features:
The backend uses Express.js. It includes JSON parsing with app.use(express.json()), a custom request logger middleware, and two main API routes: GET /api/items and POST /api/items. I also used an environment variable called GREETING to show how the app can use process.env values on Render.

Frontend Features:
The front-end uses fetch() to communicate with the Express API. The user can load items from the backend and submit a new item through the dashboard. I also kept UI features like dark mode, form validation, loading messages, error messages, responsive cards, and hover effects.

Deployment Process:
I pushed the project to GitHub and connected the repository to Render. Render automatically installed the dependencies and started the app using npm start.

Issues Encountered:
One issue was making sure the front-end used my own Express API instead of an outside mock API. I fixed this by changing the fetch calls to use /api/items. I also had to make sure the server used process.env.PORT so Render could run the app correctly.