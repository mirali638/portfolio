import React from "react";
import { useParams, Link } from "react-router-dom";
import ProjectsByCategory from "./ProjectsByCategory";

const ProjectDetails = () => {
  const { projectName } = useParams();
  let foundProject = null;

  for (const [, data] of Object.entries(ProjectsByCategory)) {
    const match = data.projects.find((p) => p.slug === projectName);
    if (match) {
      foundProject = match;
      break;
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pb-16 space-y-4 mt-28">
      <div className="bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-xl p-4 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6 items-start">
        {/* Image */}
        <img
          src={foundProject.image}  alt={foundProject.name}  className="w-48 h-48 md:w-60 md:h-60 object-cover rounded-xl"/>
        {/* Overview and Button */}
        <div className="flex flex-col justify-between flex-1">
          <div>
            <h2 className="text-2xl font-semibold">{foundProject.name}</h2>
            <p className="text-gray-600 mt-4 text-base md:text-lg leading-relaxed">  {foundProject.description2} </p>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
            {foundProject.liveLink && (
              <a
                href={foundProject.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 text-sm sm:text-base font-medium tracking-wide border border-gray-300 text-gray-800 rounded-full hover:bg-gradient-to-r from-emerald-100 via-green-100 to-gray-100 hover:shadow-md transition-all duration-300"
              >
                🚀 Live Demo
              </a>
            )}{" "}
            {foundProject.link && (
              <a
                href={foundProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 text-sm sm:text-base font-medium tracking-wide border border-gray-300 text-gray-800 rounded-full hover:bg-gradient-to-r from-emerald-100 via-green-100 to-gray-100 hover:shadow-md transition-all duration-300"
              >
                🔗 GitHub Repo
              </a>
            )}             
            <Link
              to="/projects"
              className="px-6 py-2 text-sm sm:text-base font-medium tracking-wide border border-gray-300 text-gray-800 rounded-full hover:bg-gradient-to-r from-green-100 via-emerald-100 to-white hover:shadow-md transition-all duration-300"
            >
              ← Back to Projects
            </Link>
          </div>
        </div>
      </div>
      {/* Description */}
      <div className="mt-2 bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-4 text-gray-900">  What I Learned </h3>
        <ul className="list-disc pl-5 space-y-2 text-gray-800">
          {foundProject.learnings?.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
      {/* Tech Stack */}
      <div className="mt-2 bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
        <h3 className="text-xl font-semibold mb-4">Tech Stack</h3>
        <div className="flex flex-wrap gap-3">
          {foundProject.stack?.map((tech) => (
            <span
              key={tech}
              className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ProjectDetails;