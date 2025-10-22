// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import springbootLogo from "./assets/tech_logo/springboot.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import postgreLogo from "./assets/tech_logo/postgre.png";
import intellijLogo from "./assets/tech_logo/intellij.png";

// Experience Section Logo's
import mjLogo from "./assets/company_logo/mj.png";

// Education Section Logo's
import bdmiLogo from "./assets/education_logo/bdmi.png";
import msitLogo from "./assets/education_logo/msit.png";

// Project Section Logo's
import employeeLogo from "./assets/work_logo/employee.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Spring Boot", logo: springbootLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "PostgreSQL", logo: postgreLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "IntelliJ IDEA", logo: intellijLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: mjLogo,
    role: "Backend Developer(Internship)",
    company: "mjunction services ltd",
    date: "July 2025 - August 2025",
    desc: "Completed an internship focused on modern backend development using Spring Boot. Gained hands-on experience designing and implementing the MVC architectural pattern and consuming/creating robust REST APIs. Proficiently utilized Postman for comprehensive API testing, mastering various HTTP methods including GET, POST, PUT, PATCH, and DELETE. Additionally, adapted quickly to the corporate environment, gaining valuable exposure to professional workplace collaboration and agile development practices.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "VS Code",
      "IntelliJ IDEA",
      "Postman",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: msitLogo,
    school: "Meghnad Saha Institute of Technology, Kolkata",
    date: "Sept 2023 - July 2027",
    grade: "7.5 SGPA(till 4th Semester)",
    desc: "Intensively focused on core computer science disciplines, building a strong analytical and technical foundation. Key coursework includes Data Structures and Algorithms (DSA), Operating Systems, Database Management Systems (DBMS), and Software Engineering. Actively applying theoretical knowledge to real-world challenges through semester projects and development practices to prepare for a successful career in software engineering.",
    degree: "Bachelor of Technology - Computer Science & Engineering(CSE)",
  },
  {
    id: 1,
    img: bdmiLogo,
    school: "B.D.M. International, Kolkata",
    date: "Apr 2022 - March 2023",
    grade: "81%",
    desc: "I completed my class 12 education from B.D.M. International School, Kolkata, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Biotechnology.",
    degree: "CBSE(XII) - HSC",
  },
  {
    id: 2,
    img: bdmiLogo,
    school: "B.D.M. International, Kolkata",
    date: "Apr 2020 - March 2021",
    grade: "89%",
    desc: "I completed my class 10 education from B.D.M. International School, Kolkata, under the CBSE board, where I studied Science, Maths, Social Science, English, Hindi and Information Technology.",
    degree: "CBSE(X) - SSC",
  },
];

export const projects = [
  {
    id: 0,
    title: "Employee Management System",
    description:
      "A full-stack web application built with Spring Boot (backend) and React.js (frontend) for managing employee data. This system allows users to add, update, view, and delete employee records efficiently. It demonstrates RESTful API development, CRUD operations, and frontend-backend integration in a modern web application.",
    image: employeeLogo,
    tags: [
      "React JS",
      "Spring Boot",
      "PostgreSQL",
      "Java",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/SrijeetModak/employee-management-system.git",
  },
];
