import React from "react";

const About = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-20 text-gray-800 leading-relaxed space-y-10">
      <h2 className="text-3xl md:text-4xl font-medium tracking-wider text-center pt-24 mt-8">👩‍💻 About Me</h2>
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-emerald-50 via-white to-green-50 border border-emerald-100 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 space-y-6">
        <p className="text-xl md:text-[20px] tracking-wide leading-relaxed">👋 Hello! I’m{" "}
          <span className="font-semibold text-black">Mirali Jivani</span>, currently pursuing my Bachelor’s in Computer Engineering at{" "}
          <span className="font-semibold text-black">GEC Gandhinagar</span> —
          passionate about turning ideas into real-world tech solutions.
        </p>
        <p className="text-lg tracking-wide leading-relaxed">Ever since I discovered how a simple line of code could make a computer come alive, I’ve been hooked. Whether it’s designing user interfaces or solving algorithmic challenges, I enjoy diving deep into every layer of technology. ⚙️💻</p>
        <p className="text-lg tracking-wide leading-relaxed">🚀 I'm currently learning{" "}<span className="font-semibold text-black">Next.js</span>, expanding my skills in modern web development and building fast, scalable applications.</p>
        <div className="pt-2">
          <h3 className="text-2xl font-medium text-black tracking-wide mb-4"> 🎯 Beyond the Code</h3>
          <ul className="list-disc list-inside space-y-3 text-lg tracking-wide">
            <li>🏸 <span className="font-medium">Badminton</span> is my go-to stress-buster</li>
            <li>🎧 <span className="font-medium">Music</span> helps me focus, recharge, and stay in flow</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;