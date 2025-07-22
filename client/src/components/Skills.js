import React from "react";

const skillsByCategory = {
  "Web Development": [
    { name: "HTML", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/html-1_bhuens.svg" },
    { name: "CSS", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/css-3_xe84dn.svg" },
    { name: "JavaScript", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/javascript-1_af1gxz.svg" },
    { name: "ReactJS", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/react-2_blj9wy.svg" },
    { name: "NodeJS", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/nodejs_pwzofa.png" },
    { name: "ExpressJS", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/expressjs_fq8fi5.png" },
    { name: "Tailwind CSS", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030886/tw_gcywpa.jpg" },
  ],
  Database: [
    { name: "MongoDB", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/mongodb-icon-1_rbnzap.svg" }
  ],
  "Programming Languages": [
    { name: "C", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/C_Logo_ybhcwi.png" },
    { name: "Python", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/python-5_lyvumw.svg" },
    { name: "Java", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/java_a7fqhr.webp" },
    { name: "SQL", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030884/sql_qpsrld.jpg" },
  ],
  "CS Fundamentals": [
    { name: "Data Structures and Algorithms", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/dsa_jm1wce.png" },
    { name: "Object-Oriented Programming", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/oops_va7saw.jpg" },
    { name: "Operating Systems", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/os_hx2t2w.jpg" },
    { name: "Computer Networks", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/cn_i9q4uw.jpg" },
  ],
  "Version Control": [
    { name: "Git", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/git-icon_p8kfkg.svg" },
    { name: "GitHub", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/githb_iujwcw.jpg" },
  ],
  "Development Tools": [
    { name: "Postman", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1753193447/postman_rbczjv.jpg" },
    { name: "Vite", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1753193453/vite_tijtz0.jpg" },
    { name: "Figma", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1753193439/figma_fwqcon.jpg" },
    { name: "Canva", src: "https://res.cloudinary.com/dfqr6qqt0/image/upload/v1753193431/canva_ylnqln.jpg" }
  ]
};

const Skills = () => (
  <section className="max-w-7xl mx-auto px-6 pb-16 space-y-8">
    <h2 className="text-3xl md:text-4xl font-medium tracking-wider text-center pt-24 mt-8">
      My Skills
    </h2>
    {Object.entries(skillsByCategory).map(([category, skills]) => (
      <div
        key={category}
        className="bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
      >
        <h3 className="text-2xl font-light mb-6 text-gray-800 border-b pb-2">
          {category}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {skills.map(({ name, src }) => (
            <div
              key={name}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-shadow duration-300 text-center"
            >
              <img
                src={src}
                alt={name}
                className="mx-auto w-16 h-16 mb-3 object-contain"
              />
              <p className="font-medium">{name}</p>
            </div>
          ))}
        </div>
      </div>
    ))}
  </section>
);

export default Skills;