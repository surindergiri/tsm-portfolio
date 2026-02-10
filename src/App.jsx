import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import tsmLogo from './assets/TSM-Logo.png';

function App() {
  const projects = [
    {
      title: 'Smart OCR',
      description: 'Advanced Optical Character Recognition system with high accuracy. Built with a robust Python and FastAPI backend, featuring seamless image-to-text conversion for documents and images.',
      link: 'https://smart-ocr-lyart.vercel.app/',
      tags: ['Python', 'FastAPI', 'React', 'OCR']
    },
    {
      title: 'AI Crypto Chatbot',
      description: 'Next-gen cryptocurrency intelligence agent. Features real-time market data analysis and intuitive interaction, powered by Google ADK and autonomous agents.',
      link: 'https://ai-crypto-chatbot-ruby.vercel.app/',
      tags: ['Google ADK', 'Agents', 'FastAPI', 'Crypto']
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-text">
      <Navbar />

      <main className="flex-grow">


        <section id="projects" className="py-20 bg-white">
          <div className="w-full px-4 sm:px-6 lg:px-12">
            <div className="text-center mb-16 px-4">
              <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-gray-900 mb-4 tracking-tight">Featured Projects</h2>
              <p className="text-lg font-poppins font-normal text-gray-600 max-w-2xl mx-auto">
                Explore our latest innovations.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 lg:gap-12 w-full">
              {projects.map((project, index) => (
                <div key={index} className="w-full md:w-[calc(50%-2rem)] lg:w-[calc(33.33%-3rem)] max-w-sm">
                  <ProjectCard index={index} {...project} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary text-white py-12">
        <div className="w-full px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <img src={tsmLogo} alt="TSM" className="h-16 w-auto mb-4" />
            <p className="text-white text-sm leading-relaxed max-w-sm">
              Empowering your digital journey with state-of-the-art technology solutions. The Scope Matters.
            </p>
          </div>
          <div>
            <h4 className="font-poppins font-normal mb-4 text-blue-300">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="https://thescopematters.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-poppins font-normal mb-4 text-blue-300">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>info@scopematters.com</li>
              <li>+91 62841-16831</li>
            </ul>
          </div>
        </div>
        <div className="w-full px-4 sm:px-6 lg:px-12 mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} The Scope Matters. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
