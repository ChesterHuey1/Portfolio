import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import pfp from './assets/pfp.png';
import Coherent from './assets/Coherent.png';
import ACM from './assets/ACM.png';
import SF_State from './assets/SF_State.png';
import Delaget from './assets/Delaget.jpeg';
import GolfSwing from './assets/GolfSwing.png';
import Pinpoint from './assets/Pinpoint.png';
import Spresense from './assets/Spresense.jpg';

// Navbar Component
const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => scrollToSection('about')}
            className="text-lg font-semibold text-gray-800 hover:text-gray-600 transition-colors"
          >
            Chester Huey
          </button>

          <div className="flex gap-6">
            <button
              onClick={() => scrollToSection('experience')}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Projects
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// About Section
const About = () => {
  return (
    <section id="about" className="pt-24 pb-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="flex-shrink-0 md:-ml-8">
          <div className="w-48 h-48 rounded-full bg-gray-200 overflow-hidden border-4 border-gray-100">
            <img
              src={pfp}
              alt="Chester Huey"
              className="w-full h-full object-cover object-[70%_center]"
            />
          </div>
            <div className="mt-6 space-y-3">
              <h1 className="text-2xl font-bold text-gray-900">Chester Huey</h1>
              <p className="text-gray-600">Computer Science at UC San Diego</p>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={16} />
                <span className="text-sm">San Francisco, CA</span>
              </div>
              <div className="flex gap-3 pt-2">
                <a
                  href="mailto:chesterhuey01@gmail.com"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="Email"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/chester-huey/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://github.com/ChesterHuey1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="GitHub"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About me</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                I'm a Computer Science graduate from UC San Diego and a full-stack developer. I build web applications end to end, from React and TypeScript front ends to Node.js APIs and databases.
              </p>
              <p>
                At Coherent, I owned the upgrade of a core engineering tool that teams across the company depend on every day. I sat down with the senior engineers who use it, learned how they actually work, and reshaped the tool around their day. I also brought AI into the team's workflow, building agents and automated reviews that catch mistakes before they reach production.
              </p>
              <p>
                What I enjoy most is building software that real people use. I like talking with users, turning what I hear into a clean design, and shipping it. I'm especially excited about AI tools that take repetitive work off people's plates so they can focus on the hard problems.
              </p>
              <p>
                I'm looking for full-time Software Engineering roles.
              </p>
              <p>
                I love golfing and playing badminton, and I watch a lot of baseball. I'm also a big video gamer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Experience Section
const Experience = () => {
  const experiences = [
    {
      id: 'coherent',
      company: 'Coherent Corp.',
      role: 'Software Engineering Intern',
      duration: 'June 2026 - September 2026',
      location: 'Fremont, CA',
      achievements: [
        'Migrated an optical transceiver test IDE from CMIS 4.0 to 5.4 in C#/.NET, replacing hard-coded lane counts and the FEC error histogram so 3,000+ engineers could test next-gen modules with lane banking',
        'Redesigned 10+ Test IDE screens based on feedback from weekly demos to principal engineers, letting engineers configure all lanes at once instead of one by one and cutting setup time by 50%',
        'Built a C#/.NET dashboard that shows hardware faults across all 32 data channels of a network device at once',
        'Automated CMIS 5.4 checks on memory-map commits in Bamboo CI via the OpenAI API, catching 10+ mismatches',
      ],
      logo: Coherent,
    },
    {
      id: 'acm',
      company: 'UCSD Association for Computing Machinery',
      role: 'Student Developer',
      duration: 'September 2024 - June 2025',
      location: 'San Diego, CA',
      achievements: [
        'Rebuilt the Hack School site in Next.js, TypeScript, and MDX, cutting load times by 30% for ~200 weekly visitors',
        'Built an events calendar and resource hub that 50+ students used each week to follow workshops and review at home',
        'Automated Discord and email announcements for 150+ events with a Node.js bot, saving officers 3+ hours a week',
      ],
      logo: ACM,
    },
    {
      id: 'sfsu',
      company: 'San Francisco State University, Mobile and Intelligent Computing Lab',
      role: 'Research Assistant',
      duration: 'June 2023 - August 2023',
      location: 'San Francisco, CA',
      achievements: [
        'Implemented a MobileNetV2 CNN on a Sony Spresense MCU in PyTorch, reaching 85% accuracy on 500K samples',
        'Optimized MobileNetV2 with L1-norm pruning, cutting model size by 70% and making inference 2.5x faster',
        'Deployed custom C firmware to the Sony Spresense using the Sony SDK, enabling real-time image processing',
      ],
      logo: SF_State,
    },
    {
      id: 'delaget',
      company: 'Delaget',
      role: 'Software Engineering Intern',
      duration: 'February 2023 - March 2023',
      location: 'San Francisco, CA',
      achievements: [
        'Built a React and D3.js dashboard used by owners of 100+ restaurant chains to compare sales and profit by location',
        'Charted profit, peak hours, and top sellers from 5M+ data points, showing which items sell better in certain areas',
        'Combined sales data from REST APIs, CSV, and JSON files into one clean dataset so owners saw accurate numbers',
      ],
      logo: Delaget,
    },
  ];

  return (
    <section id="experience" className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="bg-white rounded-lg p-6 border border-gray-200 flex gap-6">
              <div className="flex-shrink-0">
                <img
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  className="w-16 h-16 object-contain rounded-lg"
                />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                    <p className="text-gray-700 font-medium">
                      {exp.link ? (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          {exp.company}
                          <Github size={16} />
                        </a>
                      ) : (
                        exp.company
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{exp.duration}</p>
                    <p className="text-sm text-gray-500">{exp.location}</p>
                  </div>
                </div>
                <ul className="list-disc pl-5 mt-3 space-y-2 text-gray-700 leading-relaxed">
                  {exp.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Section
const Projects = () => {
  const projects = [
    {
      id: 'golf',
      title: 'Golf Swing Analyzer',
      duration: 'December 2026',
      description:
        'Upload a golf swing video and get coach notes in plain words on what went wrong. It finds each swing in the clip, tracks your body with MediaPipe at 80 fps, and compares it to a pro. Everything runs in the browser, so your video never leaves your device.',
      image: GolfSwing,
      tags: ['React', 'TypeScript', 'Vite', 'MediaPipe'],
    },
    {
      id: 'pinpoint',
      title: 'Reel Route (Instagram Travel Planner)',
      duration: 'October 2026 - Present',
      description:
        'A group trip planner in React and FastAPI. Friends send Instagram Reels to a bot, the bot finds each place from the caption, and everyone gets one shared itinerary. Google OR-Tools plans each day\'s fastest route in under 2 seconds.',
      image: Pinpoint,
      tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Google OR-Tools', 'Instagram API'],
      githubLink: 'https://github.com/ChesterHuey1/Social-Media-Itinerary',
    },
    {
      id: 'mic-lab',
      title: 'On-Device CNN Research (MIC Lab)',
      duration: 'June 2023 - August 2023',
      description:
        'Research at SF State\'s Mobile and Intelligent Computing Lab on running a MobileNetV2 CNN on a Sony Spresense microcontroller. It reached 85% accuracy on 500K samples, and L1-norm pruning cut model size by 70% with 2.5x faster inference.',
      image: Spresense,
      tags: ['Python', 'PyTorch', 'C', 'Sony Spresense SDK', 'L1-norm pruning', 'MobileNetV2'],
      githubLink: 'https://github.com/ChesterHuey1/On-Device-Computer-Vsion-CNN',
    },
  ];

  return (
    <section id="projects" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video bg-gray-100 overflow-hidden flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {project.githubLink ? (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <span className="text-xs text-gray-500">{project.duration}</span>
                </div>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-gray-900 hover:underline">
                    <Github size={16} /> GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-8 bg-gray-50 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-gray-600 text-sm">
          © 2026 Chester Huey: Built with React & Tailwind CSS.
        </p>
        <p className="text-gray-600 text-sm mt-2">
          <a href="https://www.flickr.com/photos/35434449@N08/48975319832" target="_blank" rel="noopener noreferrer" className="underline">Sony Spresense photo</a> by Adafruit,{' '}
          <a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY-NC-SA 2.0</a>
        </p>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="font-sans bg-white">
      <Navbar />
      <About />
      <Experience />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;