import React from 'react';

const About = () => {
  return (
    <>
      {/* About Me Section */}
      <section className="max-w-8xl mx-auto px-6 pb-20 text-gray-800 leading-relaxed space-y-10">
        <h2 className="text-3xl md:text-4xl font-medium tracking-wider text-center pt-24 mt-8">
          👩‍💻 About Me
        </h2>

        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 space-y-6">
          <div className="space-y-3">
            <h3 className="text-2xl md:text-3xl font-semibold tracking-wide text-black">
              Hello! I’m Mirali Jivani
            </h3>

            <p className="text-lg tracking-wide leading-relaxed">
              A Computer Engineering graduate from{' '}
              <span className="font-semibold text-black">GEC Gandhinagar</span>,
              passionate about technology, problem-solving, and building useful
              applications — currently navigating and enjoying my corporate life
              as an Assistant Application Developer. ⚙️💻
            </p>
          </div>

          <p className="text-lg tracking-wide leading-relaxed">
            Ever since I discovered how a simple line of code could bring an
            idea to life, I've enjoyed exploring different areas of technology.
            From developing web applications to working with business solutions,
            I enjoy learning how things work, solving challenges, and growing
            through every bug.
          </p>

          <p className="text-lg tracking-wide leading-relaxed">
            🚀 I love exploring new technologies and learning through real-world
            development — understanding how code moves from development to
            production, how issues are debugged and fixed, and how small
            improvements make applications more reliable.
          </p>

          <div className="pt-2">
            <h3 className="text-2xl font-medium text-black tracking-wide mb-4">
              🌿 Life Beyond Work
            </h3>

            <ul className="list-disc list-inside space-y-3 text-lg tracking-wide">
              <li>🏡 Enjoy spending quality time with my family.</li>
              <li>🚗 Love occasional trips and exploring new places.</li>
              <li>
                🎧 Enjoy listening to music and taking time to relax and
                recharge.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Achievements Section */}

      {/* Achievements Section */}
      <section className="max-w-8xl mx-auto px-6 pb-20 space-y-10">
        <h2 className="text-3xl md:text-4xl font-medium tracking-wider text-center pt-8">
          🏆 My Achievements
        </h2>

        {/* Professional Achievement */}
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796106169/20260312_175015_1_1_xns8hu.jpg"
                alt="Professional journey at DynaTech Systems"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold text-black">
                Started My Professional Journey
              </h3>
              <p className="text-sm font-medium text-gray-500">
                Feb 2026 - Present | DynaTech Systems
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Secured an on-campus placement at{' '}
                <span className="font-semibold text-black">
                  DynaTech Systems
                </span>
                , joined as a Trainee Application Developer, and now working as
                an{' '}
                <span className="font-semibold text-black">
                  Assistant Application Developer
                </span>
                .
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Learned real-world development practices, including writing
                clean code, unit testing, debugging, and deploying code to
                production.
              </p>
            </div>
          </div>
        </div>

        {/* Academic Achievement */}
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796107612/IMG_0ed708d1-f8e9-4d2f-a4ec-630b15232bbf_p4ltbx.jpg"
                alt="Academic Achievement - B.E. Computer Engineering"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold text-black">
                Academic Achievement
              </h3>
              <p className="text-sm font-medium text-gray-500">
                2022 - 2026 | B.E. Computer Engineering
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Successfully completed my Bachelor's degree in{' '}
                <span className="font-semibold text-black">
                  Computer Engineering
                </span>{' '}
                along with a specialized{' '}
                <span className="font-semibold text-black">
                  Minor Degree in Internet of Things (IoT)
                </span>{' '}
                from Government Engineering College, Gandhinagar, affiliated
                with Gujarat Technological University.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Graduated with an overall CGPA of{' '}
                <span className="font-semibold text-black">9.06</span>, while
                gaining additional knowledge in IoT hardware, networking,
                security, and programming.
              </p>
            </div>
          </div>
        </div>

        {/* DSA Achievement */}
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796107618/Screenshot_20261201_114347_Chrome_d41ebw.jpg"
                alt="DSA Achievement"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold text-black">
                Problem-Solving Achievement
              </h3>

              <p className="text-lg leading-relaxed text-gray-700">
                Solved over{' '}
                <span className="font-semibold text-black">
                  500+ DSA problems
                </span>{' '}
                across LeetCode, GeeksforGeeks, and Codeforces.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Strengthened my problem-solving abilities, logical thinking, and
                understanding of data structures, algorithms, and efficient
                coding practices through consistent practice.
              </p>
            </div>
          </div>
        </div>

        {/* HackTheSpring'24 Ideathon */}
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796196069/IMG-20261202-WA0008_gndvxt.jpg"
                alt="HackTheSpring'24 Ideathon Winner"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold text-black">
                HackTheSpring'24 Ideathon Winner
              </h3>
              <p className="text-sm font-medium text-gray-500">
                1–2 March 2024 | 1st Rank Winner
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Secured{' '}
                <span className="font-semibold text-black">1st place</span> at
                the HackTheSpring'24 Ideathon with our project,{' '}
                <span className="font-semibold text-black">
                  Virtual Reality Therapy for Mental & Physical Health
                </span>
                , an immersive VR-based concept focused on stress relief,
                emotional well-being, and physical rehabilitation.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Presented the project as part of{' '}
                <span className="font-semibold text-black">
                  Team Tech Titans
                </span>{' '}
                at Government Engineering College, Gandhinagar, and received a{' '}
                <span className="font-semibold text-black">
                  Certificate of Merit
                </span>{' '}
                for our achievement.
              </p>
            </div>
          </div>
        </div>

        {/* HackTheSpring'25 */}
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796105877/20250228_093137_sj1mz6.jpg"
                alt="HackTheSpring'25"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold text-black">
                HackTheSpring'25 Participant
              </h3>
              <p className="text-sm font-medium text-gray-500">
                2025 | Team of 4 Members
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Participated in{' '}
                <span className="font-semibold text-black">
                  HackTheSpring'25
                </span>{' '}
                as part of a four-member team, where we worked on the idea of a{' '}
                <span className="font-semibold text-black">
                  Freelancing Platform
                </span>{' '}
                to connect freelancers with potential clients.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Within the two-day hackathon, we made an effort to develop the
                platform and implement its key features. Although we couldn't
                complete a fully functional product, the experience helped me
                improve my frontend development skills and learn the importance
                of teamwork, time management, and working under pressure.
              </p>
            </div>
          </div>
        </div>
        
        {/* New India Vibrant Hackathon */}
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796105875/IMG-20261130-WA0011_pvcevj.jpg"
                alt="New India Vibrant Hackathon (NIH) – 2023 Finalist"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold text-black">
                New India Vibrant Hackathon (NIH) – 2023 Finalist
              </h3>
              <p className="text-sm font-medium text-gray-500">
                November 2023 | National-Level Hackathon
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Qualified for the{' '}
                <span className="font-semibold text-black">
                  Grand Finale of the New India Vibrant Hackathon (NIH) 2023
                </span>
                , organized under SSIP 2.0 by the Education Department,
                Government of Gujarat.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Our team developed a{' '}
                <span className="font-semibold text-black">
                  Government Scheme Portal
                </span>{' '}
                using Angular.js, HTML, CSS, and Express.js to simplify access
                to government welfare schemes through advanced filtering. I
                contributed to frontend development, API integration.
              </p>
            </div>
          </div>
        </div>

        {/* AI & Machine Learning Training */}
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dfqr6qqt0/image/upload/v1796105875/IMG-20250212-WA0017_uhfrzo.jpg"
                alt="AI & Machine Learning Training Certificate"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold text-black">
                AI & Machine Learning Training Certificate
              </h3>

              <p className="text-sm font-medium text-gray-500">
                3–12 February 2025 | 54+ Hours of Training
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Successfully completed a{' '}
                <span className="font-semibold text-black">
                  54+ hour certified training program on Introduction to AI and
                  Machine Learning
                </span>{' '}
                at Government Engineering College, Gandhinagar, organized in
                collaboration with BSE Institute and RUSA Gujarat.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Gained knowledge of AI and Machine Learning fundamentals,
                including supervised and unsupervised learning, model training,
                and predictive analysis.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Applied the concepts through hands-on projects, including
                developing a Placement Prediction Model using historical student
                data and building a basic language translator using Natural
                Language Processing (NLP) concepts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;