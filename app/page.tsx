
import Image from "next/image";


const skills = [
  // Data Analytics
  "Python",
  "SQL",
  "Microsoft Excel",
  "Power BI",
  "Data Analysis",
  "Data Visualization",
  "MySQL",

  // Business Analysis
  "Business Analysis",
  "Requirement Analysis",
  "BRD",
  "FRD",
  "SRS",
  "UAT",
  "User Stories",
  "Acceptance Criteria",
  "Use Case Diagram",
  "Process Flow",

  // Tools & Methodologies
  "Jira",
  "Agile Methodology",
  "Scrum",
  "BPMN 2.0",
  "Postman",
  "API Testing",

  // Web Development
  "HTML",
  "CSS",
  "React.js",
  "Next.js",
  "Git & GitHub",
];


const certifications = [
  {
    name: "Data Analyst Certificate",
    organization: "OneRoadmap",
    type: "Certificate",
  },
  {
    name: "Data Analytics",
    organization: "Deloitte",
    type: "Job Simulation",
  },
  {
    name: "Data Science",
    organization: "IBM",
    type: "Certificate",
  },
  {
    name: "Journey to Cloud",
    organization: "IBM",
    type: "Certificate",
  },
  {
    name: "Power BI – 7 Days Micro Course",
    organization: "Online Course",
    type: "Micro Course",
  },
  {
    name: "Excel Course",
    organization: "Simplilearn",
    type: "Online Course",
  },
  {
    name: "Advanced Software Engineering",
    organization: "Walmart – Forage",
    type: "Job Simulation",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#E8D1C5]">
        <div className="flex flex-wrap justify-between items-center px-6 py-5 max-w-6xl mx-auto">

          <a href="#home" className="text-2xl font-bold text-[#B66A4A]">
            Ashish.
          </a>

          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-blue-900">
            <a href="#home" className="hover:text-[#B66A4A] transition">Home</a>
            <a href="#about" className="hover:text-[#B66A4A] transition">About</a>
            <a href="#skills" className="hover:text-[#B66A4A] transition">Skills</a>
            <a href="#education" className="hover:text-[#B66A4A] transition">Education</a>
            <a href="#projects" className="hover:text-[#B66A4A] transition">Projects</a>
            <a href="#certifications" className="hover:text-[#B66A4A] transition">Certifications</a>
            <a href="#experience" className="hover:text-[#B66A4A] transition">Experience</a>
            <a href="#contact" className="hover:text-[#B66A4A] transition">Contact</a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-6xl mx-auto px-8 py-24 flex flex-col-reverse md:flex-row items-center justify-between gap-12"
      >

        
<div className="flex-1 text-center md:text-left">

  <div className="inline-flex items-center gap-2 bg-[#FAF4F0] border border-[#E8D1C5] rounded-full px-4 py-2 mb-5 animate-fade-in">
    <span className="w-2 h-2 rounded-full bg-green-500"></span>
    <span className="text-[#995438] text-sm font-semibold">
      Available for Opportunities
    </span>
  </div>

  <p className="text-[#B66A4A] font-semibold text-lg mb-3 animate-slide-left delay-100">
    Hello, I'm
  </p>

  <h1 className="text-4xl md:text-6xl font-bold text-blue-950 mb-4 animate-fade-up delay-200">
    Ashish Sunil Bonde
  </h1>

  <h2 className="text-xl md:text-2xl font-semibold text-blue-800 mb-6 leading-relaxed animate-fade-up delay-300">
    Data Analyst | Python | SQL | Excel | Power BI
  </h2>

  <p className="text-gray-600 text-lg leading-8 mb-8 max-w-xl animate-fade-up delay-300">
    IT graduate passionate about transforming raw data into
    meaningful insights. Skilled in Python, SQL, Excel and
    Power BI, with an interest in data analysis, visualization
    and solving real-world business problems.
  </p>

  <div className="flex flex-wrap justify-center md:justify-start gap-4 animate-fade-up delay-400">

    <a
      href="#projects"
      className="bg-[#B66A4A] text-white px-6 py-3 rounded-lg hover:bg-[#995438] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
    >
      View Projects
    </a>

    <a
      href="https://github.com/AshishTheCoder-16"
      target="_blank"
      rel="noopener noreferrer"
      className="border border-blue-700 text-blue-800 px-6 py-3 rounded-lg hover:bg-blue-50 hover:-translate-y-1 transition-all duration-300"
    >
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/ashish-bonde-b5262b331/"
      target="_blank"
      rel="noopener noreferrer"
      className="border border-blue-700 text-blue-800 px-6 py-3 rounded-lg hover:bg-blue-50 hover:-translate-y-1 transition-all duration-300"
    >
      LinkedIn
    </a>

    <a
      href="/Ashish_Bonde_Resume.pdf"
      download="Ashish_Bonde_Resume.pdf"
      className="border border-[#B66A4A] text-[#995438] px-6 py-3 rounded-lg hover:bg-[#FAF4F0] hover:-translate-y-1 transition-all duration-300"
    >
      Download Resume ↓
    </a>

  </div>
</div>


        {/* Profile Photo */}
       
<div className="flex-1 flex justify-center animate-slide-right delay-200">
  <div className="rounded-full p-2 border-4 border-[#E8D1C5] shadow-xl hover-lift">
    <Image
      src="/profile.webp"
      alt="Ashish Bonde"
      width={350}
      height={350}
      className="rounded-full object-cover profile-image"
    />
  </div>
</div>


      </section>

      {/* About Section */}
      <section id="about" className="bg-[#FAF4F0] py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-3xl font-bold text-blue-950 mb-6">
            About <span className="text-[#B66A4A]">Me</span>
          </h2>

          <p className="text-gray-700 text-lg leading-8 max-w-4xl">
            I am Ashish Bonde, a B.Tech graduate in Information
            Technology from KDK College of Engineering, Nagpur.
            I am passionate about Data Analytics and technology.
            I have knowledge of Python, SQL, Excel, and Power BI.
            I enjoy working with data, solving problems, and
            learning new technologies. My goal is to start my
            professional career in Data Analytics and contribute
            to meaningful projects.
          </p>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-6xl mx-auto px-8 py-20">

        <h2 className="text-3xl font-bold text-blue-950 mb-10">
          My <span className="text-[#B66A4A]">Skills</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white border border-[#E8D1C5] rounded-xl p-6 text-center text-blue-900 font-semibold shadow-sm hover:shadow-lg hover:border-[#C58A70] hover:-translate-y-1 transition"
            >
              {skill}
            </div>
          ))}

        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="bg-[#FAF4F0] py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-3xl font-bold text-blue-950 mb-10">
            My <span className="text-[#B66A4A]">Education</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-white border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">
              <p className="text-[#B66A4A] font-semibold mb-3">2026</p>
              <h3 className="text-xl font-bold text-blue-950 mb-3">
                B.Tech – Information Technology
              </h3>
              <p className="text-gray-600 leading-7 mb-4">
                KDK College of Engineering, Nagpur
              </p>
              <p className="text-[#995438] font-bold">CGPA: 8.00</p>
            </div>

            <div className="bg-white border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">
              <p className="text-[#B66A4A] font-semibold mb-3">2023</p>
              <h3 className="text-xl font-bold text-blue-950 mb-3">
                Diploma – Computer Technology
              </h3>
              <p className="text-gray-600 leading-7 mb-4">
                V.Y.W.S. Polytechnic, Badnera
              </p>
              <p className="text-[#995438] font-bold">Percentage: 76.83%</p>
            </div>

            <div className="bg-white border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">
              <p className="text-[#B66A4A] font-semibold mb-3">2020</p>
              <h3 className="text-xl font-bold text-blue-950 mb-3">
                SSC – 10th
              </h3>
              <p className="text-gray-600 leading-7 mb-4">
                Subodh High School, Paratwada
              </p>
              <p className="text-[#995438] font-bold">Percentage: 70.80%</p>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-3xl font-bold text-blue-950 mb-10">
            My <span className="text-[#B66A4A]">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Project 1 */}
            <div className="bg-[#FAF4F0] border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

              <div className="relative w-full h-52 mb-5 overflow-hidden rounded-xl">
                <Image
                  src="/projects/ai-interview.png"
                  alt="AI Interview Assistant Dashboard"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <h3 className="text-xl font-bold text-blue-950 mb-3">
                AI Powered Interview Assistant
              </h3>

              <p className="text-gray-600 mb-4 leading-7">
                An AI-powered application designed to help users
                prepare for interviews through AI-generated questions
                and interview feedback.
              </p>

              <p className="text-[#995438] text-sm font-semibold mb-5">
                Next.js | React.js | Vapi | Supabase
              </p>

              <a
                href="https://github.com/AshishTheCoder-16/ai-interview-assistant"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-800 font-semibold hover:text-[#B66A4A] transition"
              >
                View on GitHub →
              </a>
            </div>

            {/* Project 2 */}
            <div className="bg-[#FAF4F0] border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

              <h3 className="text-xl font-bold text-blue-950 mb-3">
                Sales Data Analysis
              </h3>

              <p className="text-gray-600 mb-4 leading-7">
                A data analysis project focused on exploring sales
                data and identifying useful business insights.
              </p>

              <p className="text-[#995438] text-sm font-semibold mb-5">
                Python | SQL | Data Analysis
              </p>

              <a
                href="https://github.com/AshishTheCoder-16/sales-data-analysis"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-800 font-semibold hover:text-[#B66A4A] transition"
              >
                View on GitHub →
              </a>
            </div>

            {/* Project 3 */}
            <div className="bg-[#FAF4F0] border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

              <h3 className="text-xl font-bold text-blue-950 mb-3">
                Wildlife Intrusion Alert System
              </h3>
            <img
  src="/projects/wildlife-alert.png"
  alt="Wildlife Intrusion Alert System"
  className="w-full h-70 object-cover rounded-xl"
/>
              <p className="text-gray-600 mb-4 leading-7">
                An AI-based farm monitoring system that detects
                wild animals using computer vision and sends alerts
                to help protect farms from animal intrusion.
              </p>

              <p className="text-[#995438] text-sm font-semibold mb-5">
                Python | OpenCV | YOLO | Computer Vision
              </p>

              <p className="text-gray-600 text-sm mb-5">
                Features: Real-time animal detection, buzzer alerts,
                WhatsApp and email notifications.
              </p>

              <a
                href="https://github.com/AshishTheCoder-16"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-800 font-semibold hover:text-[#B66A4A] transition"
              >
                View GitHub Profile →
              </a>
            </div>



{/* Project 4 */}
<div className="bg-[#FAF4F0] border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

  <h3 className="text-xl font-bold text-blue-950 mb-3">
    Corporate Employee Task Management System
  </h3>

  <img
    src="/projects/employee-task-management.png"
    alt="Corporate Employee Task Management System"
    className="w-full h-70 object-cover rounded-lg mb-5"
  />

  <p className="text-gray-600 mb-4 leading-7">
    A web-based employee task management system designed
    to streamline task allocation, employee management,
    and workflow monitoring within an organization.
  </p>

  <p className="text-[#995438] text-sm font-semibold mb-5">
    HTML | CSS | Java | Spring Boot | JavaScript | MySQL
  </p>

  <p className="text-gray-600 text-sm mb-5">
    Features: Admin and Employee Login, Employee Management,
    Task Assignment, Task Tracking, Status Management,
    Dashboard and Employee Performance Monitoring.
  </p>

  <p className="text-gray-600 text-sm font-semibold mb-5">
    Role: Team Leader
  </p>

  <span className="text-gray-500 text-sm">
    GitHub Repository Coming Soon
  </span>
</div>



          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="bg-[#FAF4F0] py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-3xl font-bold text-blue-950 mb-4">
            Certifications & <span className="text-[#B66A4A]">Courses</span>
          </h2>

          <p className="text-gray-600 mb-10">
            Professional learning, certifications and job simulations.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {certifications.map((certificate, index) => (
              <div
                key={certificate.name}
                className="bg-white border border-[#E8D1C5] rounded-xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
              >

                <div className="w-11 h-11 rounded-lg bg-[#FAF4F0] text-[#B66A4A] flex items-center justify-center font-bold text-lg mb-5">
                  {index + 1}
                </div>

                <h3 className="text-lg font-bold text-blue-950 mb-3">
                  {certificate.name}
                </h3>

                <p className="text-[#995438] font-semibold mb-3">
                  {certificate.organization}
                </p>

                <span className="inline-block text-xs font-semibold bg-[#FAF4F0] text-[#995438] px-3 py-2 rounded-full">
                  {certificate.type}
                </span>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Internship Experience Section */}
      <section id="experience" className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-3xl font-bold text-blue-950 mb-4">
            Internship <span className="text-[#B66A4A]">Experience</span>
          </h2>

          <p className="text-gray-600 mb-10">
            My internship experience and practical learning.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Vigo Technoworld */}
            <div className="bg-[#FAF4F0] border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

              <p className="text-[#B66A4A] font-semibold mb-3">
                Business Analytics
              </p>

              <h3 className="text-xl font-bold text-blue-950 mb-3">
                Business Analytics Intern
              </h3>

              <p className="text-gray-700 font-medium mb-3">
                Vigo Technoworld
              </p>

              <p className="text-gray-600 leading-7">
                Internship experience in the field of Business Analytics.
              </p>

              <p className="text-[#995438] text-sm font-semibold mt-5">
                25 February 2026 – 25 May 2026
              </p>

            </div>

            {/* iBase Technology */}
            <div className="bg-[#FAF4F0] border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

              <p className="text-[#B66A4A] font-semibold mb-3">
                Python Development
              </p>

              <h3 className="text-xl font-bold text-blue-950 mb-3">
                Python Developer Intern
              </h3>

              <p className="text-gray-700 font-medium mb-3">
                iBase Technology
              </p>

              <p className="text-gray-600 leading-7">
                Worked on a Text-to-Voice Conversion project
                during the Python internship.
              </p>

              <p className="text-[#995438] text-sm font-semibold mt-5">
                July 2022
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#FAF4F0] py-20">
        <div className="max-w-6xl mx-auto px-8 text-center">

          <h2 className="text-3xl font-bold text-blue-950 mb-6">
            Get In <span className="text-[#B66A4A]">Touch</span>
          </h2>

          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            I am actively looking for opportunities in Data Analytics
            and IT. Feel free to connect with me.
          </p>

          <a
            href="mailto:ashishbonde86@gmail.com"
            className="inline-block bg-[#B66A4A] text-white px-8 py-3 rounded-lg hover:bg-[#995438] transition"
          >
            Email Me
          </a>

          <div className="flex justify-center flex-wrap gap-6 mt-8">

            <a
              href="https://github.com/AshishTheCoder-16"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-800 font-semibold hover:text-[#B66A4A] transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ashish-bonde-b5262b331/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-800 font-semibold hover:text-[#B66A4A] transition"
            >
              LinkedIn
            </a>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 py-8 text-center">

        <p className="text-white">
          © 2026 Ashish Bonde. All Rights Reserved.
        </p>

        <p className="text-blue-200 text-sm mt-2">
          Built with Next.js and Tailwind CSS
        </p>

        <div className="flex justify-center gap-6 mt-4">

          <a
            href="https://github.com/AshishTheCoder-16"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#C58A70] transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/ashish-bonde-b5262b331/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#C58A70] transition"
          >
            LinkedIn
          </a>

        </div>

      </footer>

    </main>
  );
}
