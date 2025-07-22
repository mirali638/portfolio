# Mirali Jivani Portfolio

A modern, responsive personal portfolio website built with React and Node.js, featuring project showcases, skills, and a feedback form.

**Live Site:** [mirali-jivani-portfolio.netlify.app](https://mirali-jivani-portfolio.netlify.app/)

---

## Features

- **Responsive Design:** Works on all devices.
- **Project Gallery:** Showcases mini and full-stack projects.
- **Skills Section:** Highlights technical skills.
- **About Me:** Personal introduction and background.
- **Contact/Feedback:** Users can submit feedback (with star rating).
- **Animated UI:** Smooth navigation and interactive elements.

---

## Tech Stack

- **Frontend:** React, Tailwind CSS, React Router, React Toastify, Bootstrap, React Icons
- **Backend:** Node.js, Express, MongoDB, Mongoose, CORS, dotenv
- **Deployment:** Netlify (frontend), Render (backend)

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-portfolio-repo.git
cd your-portfolio-repo
```

### 2. Install Dependencies

#### Frontend
```bash
cd client
npm install
```

#### Backend
```bash
cd ../server
npm install
```

### 3. Environment Variables

#### Backend (`server/.env`)
Create a `.env` file in the `server` directory with:
```
MONGO_URI=your_mongodb_connection_string
PORT=6002
```

### 4. Run Locally

#### Backend
```bash
cd server
npm start
```

#### Frontend
```bash
cd client
npm start
```
The frontend will run on [http://localhost:3000](http://localhost:3000) and the backend on [http://localhost:6002](http://localhost:6002) by default.

---

## Deployment

- **Frontend:** Deployed on [Netlify](https://mirali-jivani-portfolio.netlify.app/)
- **Backend:** Deployed on [Render](https://mirali-jivani.onrender.com/)

### Update API URLs

In `client/src/components/Contact.js`, the backend URL is set to the Render deployment for production.

---

## Feedback & Contact

- Use the feedback form on the site to send your thoughts!
- Connect via [LinkedIn](https://www.linkedin.com/in/mirali-jivani-26495b280/) or [GitHub](https://github.com/mirali638).

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Live Demo:**  
[https://mirali-jivani-portfolio.netlify.app/](https://mirali-jivani-portfolio.netlify.app/)
