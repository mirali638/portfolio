const ProjectsByCategory = {
  "Mini Projects": {
    description:
      "A glimpse into my web dev journey — each project highlights a unique concept, from interactive UIs to core functionalities.",
    projects: [
      {
        name: "Simon Says Game",
        slug: "simon-says-game",
        description:
          "A fun game that challenges players to repeat a sequence of colors.",
        description2:
          "Built a fully interactive Simon Says Game that tests users' memory by repeating an expanding sequence of color flashes. Implemented real-time visual feedback, level tracking, and game state management using pure JavaScript.",
        link: "https://github.com/mirali638/JavaScript-Mini-projects/tree/main/Simon%20Says%20Game",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031931/ss_adyb0c.png",
        stack: ["HTML", "CSS", "JavaScript"],
        learnings: [
          "Strengthened my understanding of DOM manipulation and event handling in JavaScript.",
          "Learned to manage game state using arrays, flags, and control flow.",
          "Practiced user input validation by comparing sequences step-by-step.",
          "Understood how to structure clean, readable code for game logic.",
        ],
      },
      {
        name: "Number Guessing Game",
        slug: "number-guessing-game",
        description: "A fun game where players guess a random number.",
        description2:
          "Created an engaging Number Guessing Game, where users try to guess a randomly generated number between 1 and 50 within 10 attempts.",
        link: "https://github.com/mirali638/JavaScript-Mini-projects/tree/main/number%20guessing%20game%20",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031930/ng_p9oonq.png",
        stack: ["HTML", "CSS", "JavaScript"],
        learnings: [
          "Strengthened my understanding of DOM manipulation and event handling in JavaScript.",
          "Learned to effectively manage game state using counters, flags, and arrays.",
          "Practiced implementing input validation and providing real-time feedback to the user.",
          "Gained experience in using JavaScript to dynamically create and remove UI elements.",
        ],
      },
      {
        name: "Stone Paper Scissors",
        slug: "stone-paper-scissors",
        description:
          "A simple game that lets users play Rock, Paper, Scissors against the computer.",
        description2:
          "Developed an interactive Stone-Paper-Scissor game that allows users to play against the computer in real time.",
        link: "https://github.com/mirali638/JavaScript-Mini-projects/tree/main/stone%20paper%20scissor",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031930/sps_nbooxt.png",
        stack: ["HTML", "CSS", "JavaScript"],
        learnings: [
          "Improved understanding of event listeners and how to handle user interactions dynamically.",
          "Learned to implement conditional logic to determine game outcomes.",
          "Practiced generating randomized computer choices to simulate an opponent.",
          "Strengthened skills in updating the DOM to reflect score and result changes in real time.",
        ],
      },
      {
        name: "Tic Tac Toe",
        slug: "tic-tac-toe",
        description:
          "A simple Tic Tac Toe game built with HTML, CSS, and JavaScript.",
        description2:
          "Created a fully functional 2-player Tic-Tac-Toe game with turn-based logic and winning animations.",
        link: "https://github.com/mirali638/JavaScript-Mini-projects/tree/main/tic-tac-toe",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031931/ttt_ef4trt.png",
        stack: ["HTML", "CSS", "JavaScript"],
        learnings: [
          "Developed a deeper understanding of 2D array patterns for implementing win conditions.",
          "Gained experience in disabling/enabling UI elements based on game state.",
          "Implemented CSS animations to highlight winning moves and enhance user experience.",
          "Learned to handle turn-based logic and visually indicate the current player's turn.",
        ],
      },
      {
        name: "Quiz App",
        slug: "quiz-app",
        description:
          "Built a dynamic Quiz App with interactive questions, score tracking, and responsive design.",
        description2:
          "A simple quiz app that tests users’ knowledge on various topics by presenting multiple-choice questions and providing instant feedback.",
        link: "https://github.com/mirali638/quiz-app",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031931/qa_qerjce.png",
        stack: ["HTML", "CSS", "JavaScript", "React", "Vite", "External API"],
        learnings: [
          "Deepened understanding of React hooks (useState, useEffect, useRef) for managing component state, side effects, and DOM references.",
          "Practiced integrating external APIs in React, including asynchronous data fetching, error handling, and transforming API responses for use in the UI.",
          "Improved skills in handling user interactions, such as answer selection, score calculation, and quiz progression logic.",
          "Gained experience in building interactive, real-world web applications that combine API data, user input, and dynamic feedback.",
        ],
      },
      {
        name: "Digital Clock and Stopwatch",
        slug: "digital-clock-stopwatch",
        description:
          "A functional digital clock and stopwatch built with JavaScript.",
        description2:
          "Built a digital clock and stopwatch that displays the current date and time in real-time and includes start, stop, and reset functionality for the stopwatch.",
        link: "https://github.com/mirali638/JavaScript-Mini-projects/tree/main/digital%20clock%20and%20stopwatch",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031931/w_qyjd4s.png",
        stack: ["HTML", "CSS", "JavaScript"],
        learnings: [
          "Gained hands-on experience with setInterval() and clearInterval() for time-based operations.",
          "Learned to format hours, minutes, and seconds for consistent stopwatch display.",
          "Practiced real-time DOM updates and working with date/time objects in JavaScript.",
          "Strengthened understanding of event-driven programming using button click events.",
        ],
      },
      {
        name: "BMI Calculator",
        slug: "bmi-calculator",
        description:
          "A simple calculator to compute Body Mass Index using JavaScript.",
        description2:
          "Created a simple and interactive BMI Calculator that takes user input for height and weight, calculates Body Mass Index (BMI), and provides a health category (e.g., Underweight, Normal, Overweight, Obese).",
        link: "https://github.com/mirali638/JavaScript-Mini-projects/tree/main/BMI%20calculator%20",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031929/bmi_c1gpue.png",
        stack: ["HTML", "CSS", "JavaScript"],
        learnings: [
          "Learned how to capture and validate user input using JavaScript.",
          "Practiced performing mathematical calculations and formatting results using .toFixed().",
          "Understood how to dynamically update content in the DOM based on user interaction.",
          "Strengthened knowledge of conditional logic to categorize BMI ranges accurately.",
        ],
      },
      {
        name: "Password Generator",
        slug: "password-generator",
        description: "A tool to generate secure passwords.",
        description2:
          "Built a password generator that creates strong, random passwords based on user-defined criteria such as length and character types.",
        link: "https://github.com/mirali638/password-generator",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1753549343/Screenshot_2025-07-26_223028_u9jz5u.png",
        stack: ["Tailwind CSS", "React"],
        learnings: [
          "Enhanced understanding of React state management using useState for dynamic input handling.",
          "useCallback to optimize performance by memoizing functions that generate passwords.",
          "useEffect to handle side effects, such as copying the generated password to the clipboard.",
          "useRef to manage focus on the password input field for better user experience.",
        ],
      },
    ],
  },
  "Full-Stack Projects": {
    description:
      "Explore my full-stack projects, where clean UI/UX meets powerful backend logic — built to sharpen both frontend and backend skills.",
    projects: [
      {
        name: "Excel-analysis-platform",
        slug: "excel-analysis-platform",
        description:
          "A web application for analyzing Excel data using advanced algorithms.",
        description2:
          "Built a full-stack Excel analysis platform enabling users to upload, manage, and analyze Excel and CSV files, with user authentication, profile management, and data visualization features.",
        link: "https://github.com/mirali638/Excel-analysis-platform",
        liveLink: "https://excel-analysis-platforom.netlify.app/",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751031930/ea_adaiio.png",
        stack: [
          "Tailwind CSS",
          "React",
          "Chart.js",
          "Plotly.js",
          "Three.js",
          "jsPDF",
          "html2canvas",
          "Multer",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Axios",
          "JWT",
          "bcryptjs",
          "vercel",
        ],
        learnings: [
          "Developed full-stack web application skills by integrating a Node.js/Express backend with a React frontend for seamless user experiences.",
          "Gained hands-on experience with file upload and data processing, including handling and analyzing Excel/CSV files on the server.",
          "Strengthened knowledge of authentication and authorization by implementing secure user login, registration, and protected routes.",
          "Enhanced data visualization abilities by creating interactive charts and dashboards to present analytical insights from user-uploaded datasets.",
        ],
      },
    ],
    projects: [
      {
        name: "Vingo - Food Delivery App",
        slug: "vingo-food-delivery-app",
        description: "A web application for food delivery services.",
        description2:
          "Built a full-stack food delivery application with features like user authentication, real-time order tracking, and a responsive UI.",
        link: "https://github.com/mirali638/VINGO-Food-Delivery-App",
        liveLink: "https://vingo-food-delivery-app-2foo.onrender.com/",
        image:
          "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1760291558/Screenshot_2025-10-12_232103_ssbb3v.png",
        stack: [
          // Frontend Technologies
          "React",
          "Vite",
          "React Router DOM",
          "Tailwind CSS",
          "Redux Toolkit",
          "Axios",
          "React Icons",
          "Leaflet.js",
          "Socket.IO Client",
          "React Spinners",
          "Recharts",
          "React Leaflet",

          // Backend Technologies
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "JWT",
          "bcryptjs",
          "Socket.IO",
          "Razorpay",
          "Cloudinary",
          "Nodemailer",
          "Multer",
          "Cookie Parser",
          "CORS",
          "Dotenv",

          // Development & Deployment
          "ESLint",
          "Nodemon",
          "Vercel",
          "Render",
        ],
        learnings: [
          "Developed full-stack web application skills by integrating a Node.js/Express backend with a React frontend for seamless user experiences across multiple user roles (customers, restaurant owners, delivery personnel).",
          "Gained hands-on experience with real-time communication systems by implementing WebSocket connections using Socket.IO for live order tracking, delivery boy location updates, and instant notifications.",
          "Strengthened knowledge of authentication and authorization by implementing secure JWT-based authentication, role-based access control, Google OAuth integration, and OTP-based password recovery systems.",
          "Enhanced geolocation and mapping capabilities by integrating Leaflet.js for interactive maps, implementing MongoDB geospatial queries for location-based services, and building real-time delivery tracking systems.",
          "Mastered payment gateway integration by implementing Razorpay for secure online payments, payment verification systems, and supporting multiple payment methods including cash-on-delivery.",
        ],
      },
    ],
  },
};

export default ProjectsByCategory;
