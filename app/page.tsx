import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaTelegramPlane,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaJsSquare,
  FaEnvelope,
} from "react-icons/fa";
import { FaFlutter } from "react-icons/fa6";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiFirebase,
  SiMysql,
} from "react-icons/si";
import me from "./assets/me.png";
import webicon from "./assets/website-icon.png";
import developericon from "./assets/developericon.png"
import support from "./assets/support.webp";
import cambodia from "./assets/cambodia.png"
import english from "./assets/english.png"
import china from "./assets/china.png"

// Add this style block for the horizontal scroll animation
const slideLoopStyle = `
@keyframes slide-horizontal-loop {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.animate-horizontal-loop {
  animation: slide-horizontal-loop 10s linear infinite;
  white-space: nowrap;
}
`;

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50">
      {/* Animation style */}
      <style>{slideLoopStyle}</style>
      {/* Navbar */}
      <nav className="bg-white shadow-md px-4 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Hello, Its me Thay Vanchhai</h1>
        </div>
        <div className="flex gap-4 sm:gap-6 justify-center">
          <Link
            href="https://www.facebook.com/share/15XoPYY344/?mibextid=wwXIfr"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF className="text-xl" />
            Facebook
          </Link>
          <Link
            href="https://t.me/thay_vanchhai"
            className="flex items-center gap-2 text-blue-500 hover:text-blue-700 font-semibold transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTelegramPlane className="text-xl" />
            Telegram
          </Link>
        </div>
      </nav>

      {/* Profile Image */}
      <div className="flex justify-center mt-20">
        <div className="w-[200px] h-[200px] relative">
          <Image
            src={me}
            alt="Profile picture of Thay Vanchhai"
            fill
            className="rounded-full object-cover shadow-lg border-4 border-white ring-4 ring-blue-200"
          />
        </div>
      </div>

      {/* Intro */}
      <div>
        <h2 className="text-3xl font-bold text-center mt-8 text-black">Welcome to My Portfolio</h2>
        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto px-4">
          I am a passionate developer with a keen interest in web and mobile technologies. This portfolio showcases my work and skills.
        </p>
      </div>

      {/* Skills Section */}
      <div className="mt-20 px-4">
        <h3 className="text-2xl font-semibold text-center text-black">My Skills(Programming language)</h3>
        <div className="overflow-x-hidden w-full mt-6">
          <div className="flex gap-72 animate-horizontal-loop text-center text-gray-700">
            <div className="flex flex-col items-center">
              <FaFlutter className="text-4xl text-blue-500" />
              <p className="mt-2">Flutter</p>
            </div>
            <div className="flex flex-col items-center">
              <FaJsSquare className="text-4xl text-yellow-400" />
              <p className="mt-2">JavaScript</p>
            </div>
            <div className="flex flex-col items-center">
              <FaHtml5 className="text-4xl text-orange-500" />
              <p className="mt-2">HTML5</p>
            </div>
            <div className="flex flex-col items-center">
              <FaCss3Alt className="text-4xl text-blue-600" />
              <p className="mt-2">CSS</p>
            </div>
            <div className="flex flex-col items-center">
              <SiTailwindcss className="text-4xl text-sky-400" />
              <p className="mt-2">Tailwind CSS</p>
            </div>
            <div className="flex flex-col items-center">
              <FaReact className="text-4xl text-cyan-400" />
              <p className="mt-2">React.js</p>
            </div>
            <div className="flex flex-col items-center">
              <SiNextdotjs className="text-4xl text-black" />
              <p className="mt-2">Next.js</p>
            </div>
            <div className="flex flex-col items-center">
              <FaNodeJs className="text-4xl text-green-600" />
              <p className="mt-2">Node.js</p>
            </div>
            <div className="flex flex-col items-center">
              <SiFirebase className="text-4xl text-orange-400" />
              <p className="mt-2">Firebase</p>
            </div>
            <div className="flex flex-col items-center">
              <SiMysql className="text-4xl text-blue-700" />
              <p className="mt-2">MySQL</p>
            </div>
          </div>
        </div>
      </div>
      {/* About Me Section */}
      <div className="mt-24 px-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-black relative inline-block">
          About Me
          <span className="block w-20 h-1 bg-orange-400 mx-auto mt-2"></span>
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto">
          {/* Image Section */}
          <div className="relative">
            <div className="border-l-4 border-b-4 border-orange-500 w-[220px] h-[280px] absolute left-2 top-2 z-0"></div>
            <div className="relative z-10 w-[220px] h-[280px] bg-white shadow-md">
              <Image
                src={me}
                alt="Profile"
                width={220}
                height={280}
                className="object-cover"
              />
            </div>
          </div>

          {/* Info Section */}
          <div className="text-gray-700 max-w-xl">
            <p className="mb-4">
              Hello I am <span className="font-semibold text-black">Thay Vanchhai</span>, I am a web designer &
              developer. The technologies I use to build web applications are React.js, Next.js, and Flutter for mobile applications.
            </p>
            <p className="mb-6 text-sm text-gray-500">
              I enjoy crafting modern user interfaces and functional web/mobile applications. I love solving complex problems and continuously learning new technologies.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div><span className="font-semibold">Name:</span> Thay Vanchhai</div>
              <div><span className="font-semibold">Email:</span> vanchhaithay82@gmail.com</div>
              <div><span className="font-semibold">Phone:</span> +855 87631748</div>
              <div><span className="font-semibold">Date of Birth:</span> 15-Apr-2004</div>
              <div><span className="font-semibold">Nationality:</span> Cambodian</div>
              <div><span className="font-semibold">Address:</span> Phnom Penh, Cambodia</div>
            </div>
          </div>
        </div>
      </div>
      {/* My Services Section */}
      <div className="mt-24 px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-black">
          My <span className="text-pink-500">Services</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Service Item */}
          <div className="bg-blue-700 text-white text-center rounded-lg p-6 shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <Image src={webicon} alt="Web Design" width={64} height={64} className="mx-auto" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Web Developer</h3>
            <p className="text-sm">
              Creating modern and responsive website designs with user-friendly interfaces.
            </p>
          </div>
          <div className="bg-blue-700 text-white text-center rounded-lg p-6 shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <Image src={developericon} alt="Development" width={64} height={64} className="mx-auto" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Development</h3>
            <p className="text-sm">
              Building functional and efficient web and mobile applications with clean code.
            </p>
          </div>

          <div className="bg-blue-700 text-white text-center rounded-lg p-6 shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <Image src={support} alt="Support" width={64} height={64} className="mx-auto" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Support</h3>
            <p className="text-sm">
              Providing continuous support and maintenance for your websites and apps.
            </p>
          </div>
        </div>
      </div>
      {/* My Resume Section */}
      <div className="mt-24 px-4 bg-indigo-900 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">
          My <span className="text-pink-500">Resume</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Education */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-8">Education</h3>
            <div className="relative border-l-2 border-pink-500 pl-6 space-y-8">
              {/* Education Item */}
              <div className="relative">
                <div className="absolute -left-3 top-1 w-3 h-3 bg-pink-500 rounded-full"></div>
                <div className="bg-indigo-800 p-4 rounded-lg text-white border border-gray-400">
                  <h4 className="font-semibold">Sreng Kim High School</h4>
                  <p className="text-pink-300 text-sm">2019 - 2022</p>
                  <p className="mt-2 text-sm">FINISHED HIGH SCHOOL AT SRENG KIM HIGH SCHOOL.</p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-3 top-1 w-3 h-3 bg-pink-500 rounded-full"></div>
                <div className="bg-indigo-800 p-4 rounded-lg text-white border border-gray-400">
                  <h4 className="font-semibold">ROYAL UNIVERSITY of PHNOM PENH (RUPP)</h4>
                  <p className="text-pink-300 text-sm">2022 - PRESENT</p>
                  <p className="mt-2 text-sm">Major: IT Engineering (Year 04, Semester 01)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-8">Experience | VOLUNTEER</h3>
            <div className="relative border-l-2 border-pink-500 pl-6 space-y-8">
              {/* Experience Item */}
              <div className="relative">
                <div className="absolute -left-3 top-1 w-3 h-3 bg-pink-500 rounded-full"></div>
                <div className="bg-indigo-800 p-4 rounded-lg text-white border border-gray-400">
                  <h4 className="font-semibold">Frontend Developer</h4>
                  <p className="text-pink-300 text-sm">FEB - 2025 | MAR - 2025 : FINTECH CENTER</p>
                  <p className="mt-2 text-sm">
                    • Objective: Frontend about Fintech Center of Cambodia.<br></br>
                    • Used with: NextJs, Tailwind<br></br>
                    <a href="https://github.com/Thayvanchhai11/fintech.git" className="text-blue-500">• GITHUB CODE</a>
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-3 top-1 w-3 h-3 bg-pink-500 rounded-full"></div>
                <div className="bg-indigo-800 p-4 rounded-lg text-white border border-gray-400">
                  <h4 className="font-semibold">Web Designer</h4>
                  <p className="text-pink-300 text-sm">Nov - 2024 | Jan - 2025 : LUXXRY CABIN HOTEL(RUPP)</p>
                  <p className="mt-2 text-sm">
                    • Objective: Online Booking & Tracking Ordered<br></br>
                    • Used with: HTML, CSS, JavaScript, NextJs, Supabase<br></br>
                    <a href="https://the-wild-oasis-website.vercel.app/cabins" className="text-blue-500">• DEPLOY</a>
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-3 top-1 w-3 h-3 bg-pink-500 rounded-full"></div>
                <div className="bg-indigo-800 p-4 rounded-lg text-white border border-gray-400">
                  <h4 className="font-semibold">Mobile Develop</h4>
                  <p className="text-pink-300 text-sm">Mar - 2025 | Jun - 2025: PROJECT BUILD MANAGEMENT(RUPP)</p>
                  <p className="mt-2 text-sm">
                    • Objective: User Login & store data<br></br>
                    • Used with: Flutter & Firebase<br></br>
                    <a href="https://github.com/Thayvanchhai11/flutterappmanagement.git" className="text-blue-500">• GITHUB CODE</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
            <div className="mt-24 px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-black">
          My <span className="text-blue-500">Language</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Service Item */}
          <div className="bg-blue-500 text-white text-center rounded-lg p-6 shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <Image src={cambodia} alt="Web Design" width={64} height={64} className="mx-auto" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Khmer</h3>
            <p className="text-sm">
              Mother Toungue
            </p>
          </div>

          <div className="bg-blue-500 text-white text-center rounded-lg p-6 shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <Image src={english} alt="Development" width={64} height={64} className="mx-auto" />
            </div>
            <h3 className="font-semibold text-lg mb-2">English</h3>
            <p className="text-sm">
              Intermediete
            </p>
          </div>

          <div className="bg-blue-500 text-white text-center rounded-lg p-6 shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <Image src={china} alt="Support" width={64} height={64} className="mx-auto" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Chinese</h3>
            <p className="text-sm">
              Good
            </p>
          </div>
        </div>
      </div>
      <div className="mt-24 px-4 py-1 text-black">
        <h2 className="text-3xl font-bold text-center mb-12">
          Contact <span className="text-pink-500">Me</span>
        </h2>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
            <p className="mb-6">
              I’m always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Reach out through any of the channels below.
            </p>
            <p className="mb-2"><span className="font-semibold">Email:</span> vanchhaithay82@gmail.com</p>
            <p className="mb-2"><span className="font-semibold">Phone:</span> +855 87631748</p>
            <p><span className="font-semibold">Location:</span> Phnom Penh, Cambodia</p>
          </div>

          {/* Contact Icons */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-4">Connect with me</h3>
              <div className="flex items-center space-x-6">
                <Link
                  href="https://www.facebook.com/share/15XoPYY344/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 transition-colors text-3xl"
                >
                  <FaFacebookF />
                </Link>

                <Link
                  href="https://t.me/thay_vanchhai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-700 transition-colors text-3xl"
                >
                  <FaTelegramPlane />
                </Link>

                <Link
                  href="mailto:vanchhaithay82@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-700 transition-colors text-3xl"
                >
                  <FaEnvelope />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
{/* Footer */}
<footer className="bg-indigo-950 text-gray-300 mt-24">
  <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
    
    {/* Brand Section */}
    <div>
      <h2 className="text-white text-lg font-bold">Thay Vanchhai</h2>
      <p className="mt-2 text-sm text-gray-400">
        Full-Stack Developer | Mobile & Web Enthusiast
      </p>
      <p className="mt-4 text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Thay Vanchhai. All rights reserved.
      </p>
    </div>

    {/* Social Media */}
    <div>
      <h3 className="text-white font-semibold mb-3">Connect</h3>
      <div className="flex space-x-4">
        <Link
          href="https://www.facebook.com/share/15XoPYY344/?mibextid=wwXIfr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-white transition-colors text-2xl"
        >
          <FaFacebookF />
        </Link>

        <Link
          href="https://t.me/thay_vanchhai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:text-white transition-colors text-2xl"
        >
          <FaTelegramPlane />
        </Link>

        <Link
          href="mailto:vanchhaithay82@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-400 hover:text-white transition-colors text-2xl"
        >
          <FaEnvelope />
        </Link>
      </div>
    </div>
  </div>

  {/* Bottom Border */}
  <div className="border-t border-gray-700 text-center py-4 text-xs text-gray-500">
    Made by Thay Vanchhai
  </div>
</footer>

    </div>
  );
}