# Good Morning App

A full-stack web application to submit and store user details like name, phone number, and email. Built with **Next.js** for the frontend and **Node.js + Express + PostgreSQL** for the backend.

## Features

* User-friendly form to submit:

  * Name
  * Phone number
  * Email address
* Stores data in a PostgreSQL database
* Responsive design with modern frontend styling

## Tech Stack

**Frontend:**

* Next.js (React)
* TypeScript
* Tailwind CSS (optional)

**Backend:**

* Node.js
* Express.js
* PostgreSQL

**Other:**

* Git for version control
* REST API for communication between frontend and backend

## Installation

1. Clone the repo:

```bash
git clone https://github.com/username/good-morning-app.git
cd good-morning-app
```

2. Install dependencies for frontend:

```bash
cd frontend
npm install
```

3. Install dependencies for backend:

```bash
cd ../backend
npm install
```

4. Set up PostgreSQL database and configure connection in `backend/src/config/db.js`.

## Running the App

**Backend:**

```bash
cd backend
npm start
```

**Frontend:**

```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Contributing

Feel free to fork this repository, create branches for features, and submit pull requests.

## License

This project is open-source and available under the MIT License.
