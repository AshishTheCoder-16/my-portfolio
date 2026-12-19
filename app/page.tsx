
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-orange-100">
        <div className="flex flex-wrap justify-between items-center px-8 py-5 max-w-6xl mx-auto">

          <a href="#home" className="text-2xl font-bold text-[#B66A4A]">
            Ashish.
          </a>

          <div className="flex flex-wrap justify-center gap-5 text-sm font-medium text-blue-900">
            <a href="#home" className="hover:text-[#B66A4A] transition">Home</a>
            <a href="#about" className="hover:text-[#B66A4A] transition">About</a>
            <a href="#skills" className="hover:text-[#B66A4A] transition">Skills</a>
            <a href="#projects" className="hover:text-[#B66A4A] transition">Projects</a>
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

          
<div className="inline-flex items-center gap-2 bg-[#FAF4F0] border border-[#E8D1C5] rounded-full px-4 py-2 mb-5">

  <span className="w-2 h-2 rounded-full bg-green-500"></span>

  <span className="text-[#995438] text-sm font-semibold">
    Available for Opportunities
  </span>

</div>

<p className="text-[#B66A4A] font-semibold text-lg mb-3">
  Hello, I'm
</p>


          <h1 className="text-4xl md:text-6xl font-bold text-blue-950 mb-4">
            Ashish Sunil Bonde
          </h1>

          
<h2 className="text-xl md:text-2xl font-semibold text-blue-800 mb-6 leading-relaxed">
  Data Analyst | Python | SQL | Excel | Power BI
</h2>


          
<p className="text-gray-600 text-lg leading-8 mb-8 max-w-xl">
  IT graduate passionate about transforming raw data into
  meaningful insights. Skilled in Python, SQL, Excel and
  Power BI, with an interest in data analysis, visualization
  and solving real-world business problems.
</p>


          <div className="flex flex-wrap justify-center md:justify-start gap-4">

            <a
              href="#projects"
              className="bg-[#B66A4A] text-white px-6 py-3 rounded-lg hover:bg-[#995438] transition"
            >
              View Projects
            </a>

            <a
              href="https://github.com/AshishTheCoder-16"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-700 text-blue-800 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ashish-bonde-b5262b331/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-700 text-blue-800 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              LinkedIn
            </a>

            <a
              href="/Ashish_Bonde_Resume.pdf"
              download="Ashish_Bonde_Resume.pdf"
              className="border border-[#B66A4A] text-orange-600 px-6 py-3 rounded-lg hover:bg-orange-50 transition"
            >
              Download Resume ↓
            </a>

          </div>
        </div>

        {/* Profile Photo */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#C58A70] shadow-xl shadow-orange-100">

            <Image
              src="/profile.webp"
              alt="Ashish Bonde"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 256px, 320px"
            />

          </div>
        </div>

      </section>

      {/* About Section */}
      <section id="about" className="bg-orange-50 py-20">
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
            professional career as a Data Analyst and contribute
            to meaningful projects.
          </p>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-6xl mx-auto px-8 py-20">

        <h2 className="text-3xl font-bold text-blue-950 mb-10">
          My <span className="text-[#B66A4A]">Skills</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {[
            "Python",
            "SQL",
            "Microsoft Excel",
            "Power BI",
            "HTML",
            "CSS",
            "React.js",
            "Next.js",
            "Git & GitHub",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-white border border-[#E8D1C5] rounded-xl p-6 text-center text-blue-900 font-semibold shadow-sm hover:shadow-lg hover:border-[#C58A70] hover:-translate-y-1 transition"
            >
              {skill}
            </div>
          ))}

        </div>
      </section>

      {/* Projects Section */}
      
<section id="projects" className="bg-[#FAF4F0] py-20">
  <div className="max-w-6xl mx-auto px-8">

    <h2 className="text-3xl font-bold text-blue-950 mb-10">
      My <span className="text-[#B66A4A]">Projects</span>
    </h2>

    <div className="grid md:grid-cols-2 gap-8">

      {/* Project 1 */}
      <div className="bg-white border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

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
      <div className="bg-white border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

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
      <div className="bg-white border border-[#E8D1C5] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

        <h3 className="text-xl font-bold text-blue-950 mb-3">
          Wildlife Intrusion Alert System
        </h3>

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
          View on GitHub →
        </a>
      </div>

    </div>
  </div>
</section>


      {/* Contact Section */}
      <section id="contact" className="max-w-6xl mx-auto px-8 py-20 text-center">

        <h2 className="text-3xl font-bold text-blue-950 mb-6">
          Get In <span className="text-[#B66A4A]">Touch</span>
        </h2>

        <p className="text-gray-600 text-lg mb-8">
          I am actively looking for opportunities in Data Analytics
          and IT. Feel free to contact me.
        </p>

        <a
          href="mailto:ashishbonde86@gmail.com"
          className="inline-block bg-[#B66A4A] text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
        >
          Email Me
        </a>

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
