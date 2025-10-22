import React from "react";
// ⚠️ NEW IMPORT
import { useTypewriter, Cursor } from "react-simple-typewriter";

import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profile2.png";

const About = () => {
  // ⚠️ NEW LOGIC: useTypewriter Hook
  const [text] = useTypewriter({
    words: ["Fullstack Developer", "UI/UX Designer", "Coder"],
    loop: {}, // Loop infinitely
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 2000,
  });

  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Srijeet Modak
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">
              I am a {/* 👈 ADD SPACE HERE FOR LAYOUT FIX */}
            </span>

            {/* ⚠️ NEW JSX COMPONENT USAGE */}
            <span className="text-[#8245ec]">{text}</span>
            <Cursor
              cursorStyle="|"
              cursorColor="#8245ec" // Matches your text color
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I am a Full-Stack Developer specializing in building scalable web
            applications. I am skilled in both frontend and backend development,
            using React for dynamic user interfaces and Spring Boot for creating
            robust, efficient backend solutions. My expertise includes
            architecting applications using the MVC pattern, designing and
            implementing REST APIs, and managing data with SQL databases. I
            focus on delivering seamless user experiences and high-performance
            solutions.
          </p>
          <a
            href="https://drive.google.com/file/d/1j4Qb4SVJm4cDFnPubMrrgDBfYUZWBDEo/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            DOWNLOAD RESUME
          </a>
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Tarun Kaushik"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
