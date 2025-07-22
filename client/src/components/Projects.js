import React from "react";
import {Link} from "react-router-dom"
import ProjectsByCategory from "./ProjectsByCategory.js";

const Projects = () => (
  <section className="max-w-7xl mx-auto px-6 pb-16 space-y-8">
    <h2 className="text-3xl md:text-4xl font-medium tracking-wider text-center pt-24 mt-8">  My Projects </h2>
    {Object.entries(ProjectsByCategory).map(([category, data]) => (
      <div  key={category}  className="bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300" >
        <div>
          <h3 className="text-2xl font-light mb-1 text-gray-900 border-b pb-2">  {category} </h3>
          <p className="text-gray-700 mb-6">  {data.description} </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.projects.map(({ name, description, link , slug}, index) => (
            <div  key={name}  className="bg-white text-black border border-gray-400 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-500 ease-in-out hover:bg-gradient-to-r from-emerald-50 via-green-50 to-gray-50 group">
              <div>
                <h4 className="text-xl font-medium mb-2 text-gray-900 group-hover:text-emerald-700 transition-colors duration-300"> {index + 1}. <span>{name}</span> </h4>
                <p className="text-gray-800 text-sm leading-relaxed">{description}</p>
              </div>
              <Link
                to={`/projects/${slug}`}
                className="mt-6 inline-block text-center text-sm font-medium tracking-wide text-gray-900 px-5 py-2 rounded-full bg-gradient-to-r from-emerald-100 via-green-100 to-gray-100 border border-gray-300 shadow hover:shadow-md transition-all duration-300"
              >
                View Details ↗
              </Link>
            </div>
          ))}
        </div>
      </div>
    ))}
  </section>
);

export default Projects;