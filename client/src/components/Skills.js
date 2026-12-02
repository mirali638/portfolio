const skillsByCategory = {
  'Microsoft Power Platform & Dynamics 365': [
    {
      name: 'Dynamics 365 CRM',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160691/IMG_fbb35a7e-6b3a-4d79-af42-51a2b1e3ee03_k9yot2.png',
    },
    {
      name: 'Power Pages',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160690/IMG_a65f2912-f3b8-4a06-8212-ab75715b844d_lvkq5y.jpg',
    },
    {
      name: 'Model-Driven Apps',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160691/IMG_1c5b44ff-27e1-47b7-be5a-ecc8cd46c1bb_rthuhm.png',
    },
    {
      name: 'Power Automate',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160691/IMG_211b5179-b07b-41e3-87ad-e0036cdca5ff_rq6bpa.png',
    },
    {
      name: 'C# Plugins',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160690/IMG_6f5ca472-2c25-404c-9969-ae2b1390a0f6_odasdt.jpg',
    },
    {
      name: 'Web Resources',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160690/dynamics-365-1024x576_kfaz1s.jpg',
    },
    {
      name: 'Azure Functions',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795607309/IMG_e427918b-ac48-4006-9428-9fc0844aebcf_d8olqz.png',
    },
  ],
  'Web Development': [
    {
      name: 'JavaScript',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/javascript-1_af1gxz.svg',
    },
    {
      name: 'jQuery',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795607309/IMG_cd1ac6d0-e4d8-4fd4-b874-66095d133785_vyum03.png',
    },
    {
      name: 'React.js',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/react-2_blj9wy.svg',
    },
    {
      name: 'Node.js',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/nodejs_pwzofa.png',
    },
    {
      name: 'Express.js',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/expressjs_fq8fi5.png',
    },
    {
      name: 'HTML',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/html-1_bhuens.svg',
    },
    {
      name: 'CSS',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/css-3_xe84dn.svg',
    },
    {
      name: 'Bootstrap',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795607309/IMG_ea24e842-9be0-4652-89e2-38b3c6b18859_hc6axu.jpg',
    },
    {
      name: 'Tailwind CSS',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030886/tw_gcywpa.jpg',
    },
    {
      name: 'Redux',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795606847/IMG_b0540cdf-82a6-45d0-a236-baf3a3c68d39_jk49gn.png',
    },
  ],
  'Database & APIs': [
    {
      name: 'MongoDB',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/mongodb-icon-1_rbnzap.svg',
    },
    {
      name: 'REST APIs',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795607309/IMG_b87417cc-438d-40ce-9346-cb25d7c40fa3_mrxazm.png',
    },
    {
      name: 'OData',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795606814/IMG_88821336-bbf3-4c87-8b27-6f36688cc49a_fhvfqh.png',
    },
  ],
  'Programming Languages': [
    {
      name: 'Java',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/java_a7fqhr.webp',
    },
    {
      name: 'Python',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/python-5_lyvumw.svg',
    },
    {
      name: 'SQL',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030884/sql_qpsrld.jpg',
    },
  ],
  'CS Fundamentals': [
    {
      name: 'Data Structures and Algorithms',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/dsa_jm1wce.png',
    },
    {
      name: 'Object-Oriented Programming',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/oops_va7saw.jpg',
    },
    {
      name: 'Operating Systems',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030883/os_hx2t2w.jpg',
    },
    {
      name: 'Computer Networks',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/cn_i9q4uw.jpg',
    },
  ],
  'Development Tools': [
    {
      name: 'Postman',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1753193447/postman_rbczjv.jpg',
    },
    {
      name: 'Git',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030867/git-icon_p8kfkg.svg',
    },
    {
      name: 'GitHub',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1751030866/githb_iujwcw.jpg',
    },
    {
      name: 'Azure DevOps',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160690/IMG_2cbb2a6e-3409-4035-92fa-564aa45d9cf5_av4nl3.webp',
    },
    {
      name: 'Jupyter Notebook',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795606201/IMG_cedcdba2-43b6-4259-98c5-5a8a66474845_uxjkr3.png',
    },
    {
      name: 'XrmToolBox',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795160690/IMG_2b6f79a9-6782-408e-9cb0-7e252b8c8a62_wuj46l.png',
    },
    {
      name: 'Dataverse REST Builder',
      src: 'https://res.cloudinary.com/dfqr6qqt0/image/upload/v1795606201/IMG_934b79a2-efa3-462f-90bc-8b1e0c512259_c2ae7c.png',
    },
  ],
};

const Skills = () => (
  <section className="max-w-7xl mx-auto px-6 pb-16 space-y-8">
    <h2 className="text-3xl md:text-4xl font-medium tracking-wider text-center pt-24 mt-8">
      My Skills
    </h2>
    {Object.entries (skillsByCategory).map (([category, skills]) => (
      <div
        key={category}
        className="bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
      >
        <h3 className="text-2xl font-light mb-6 text-gray-800 border-b pb-2">
          {category}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {skills.map (({name, src}) => (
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