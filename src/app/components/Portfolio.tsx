import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Project {
  id: number;
  name: string;
  description: string;
  tech: string[];
  category: 'fullstack' | 'htmlcssjs' | 'htmlcss' | 'c';
  image: string;
  github?: string;
  live?: string;
  linkedin?: string;
}

const projects: Project[] = [
  // Full Stack Projects
  { id: 1, name: 'HealthCare', description: 'Patient records management system', tech: ['React', 'Tailwind', 'Firebase'], category: 'fullstack', image: '/Projects/HealthCare.png', github: 'https://github.com/MuaddhAlsway/Healthcare-Management-System-Frontend-UI', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_healthcareit-reactjs-frontenddevelopment-activity-7359930755919044608-gjP7?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 2, name: 'Adusity', description: 'Real estate portfolio', tech: ['React', 'Tailwind', 'Vite'], category: 'fullstack', image: '/Projects/industy.png', github: 'https://github.com/MuaddhAlsway/adusityClone.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_realestate-webdevelopment-react-activity-7409078613259632640-RitL?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 3, name: 'Netflix Clone', description: 'Streaming platform', tech: ['React', 'Tailwind'], category: 'fullstack', image: '/Projects/Netflix-Clomne.png', github: 'https://github.com/MuaddhAlsway/Netflix-Clone-PremiumLab.git', live: 'https://netflix-clone-pcqb.onrender.com/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_corelab-netflixclone-reactjs-activity-7375721564027224064-Ytur?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 4, name: 'Disney+ Clone', description: 'Streaming service', tech: ['React', 'Tailwind', 'Vite'], category: 'fullstack', image: '/Projects/dISNEY.png', github: 'https://github.com/MuaddhAlsway/Disney-Clone-Premium.git', live: 'https://disney-clone-seven-sigma.vercel.app/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_react-tailwindcss-vite-activity-7379278852923019264-YVA7?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 5, name: 'Authentication', description: 'Login/Register/Sign-In pages', tech: ['Next.js', 'React', 'Tailwind', 'TypeScript'], category: 'fullstack', image: '/Projects/authh.png', github: 'https://github.com/MuaddhAlsway/Authutication.git', live: 'https://next-auth-system.vercel.app/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_react-nextjs-tailwindcss-activity-7397296766313914369-iFwh?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 6, name: 'Spotify Clone', description: 'Music player app', tech: ['React', 'Tailwind', 'React Router'], category: 'fullstack', image: '/Projects/spotifyclone.png', github: 'https://github.com/MuaddhAlsway/Spotify-Clone.git', live: 'https://muaddhalsway.github.io/Spotify-Clone/', linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7400187574398541824/' },
  { id: 7, name: 'Gemini Clone', description: 'Trading dashboard', tech: ['React', 'Tailwind'], category: 'fullstack', image: '/Projects/Gimini-Clone.png', github: 'https://github.com/MuaddhAlsway/Gimini-Clone-Premiumm.git', live: 'https://gemini-clone-psi.vercel.app/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_react-frontenddevelopment-tailwindcss-activity-7383243120278323200-wzqH?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 8, name: 'TD Logistics', description: 'Logistics services platform', tech: ['Next.js', 'TypeScript', 'SQLite', 'Tailwind'], category: 'fullstack', image: '/Projects/TD.png', github: 'https://github.com/MuaddhAlsway/TD-cloudflare-deploy.git', live: 'https://tdlogistics.co/' },
  { id: 9, name: 'TRQ Studio', description: 'Modern Portfolio & CMS Platform', tech: ['Next.js', 'React', 'Tailwind', 'CMS'], category: 'fullstack', image: '/Projects/TRQ.png', github: 'https://github.com/MuaddhAlsway/TRQ-Archicator-Studio.git', live: 'https://production.trq-studio.pages.dev/' },
  { id: 10, name: 'Riyadah', description: 'Accounting firm website', tech: ['Next.js', 'React', 'Tailwind'], category: 'fullstack', image: '/Projects/ALRYADH.png', github: 'https://github.com/MuaddhAlsway/Alryadh.git', live: 'https://bc0161e1.riyadah-certified-accountants-saudi-arabia.pages.dev/' },
  { id: 11, name: "Writer's Journey", description: 'Book Launch Platform', tech: ['Next.js', 'React', 'Tailwind'], category: 'fullstack', image: '/Projects/WRITING.png', github: 'https://github.com/MuaddhAlsway/Writer-Website-Landing-Page.git' },
  { id: 12, name: 'Mesaha Lakum', description: 'E-commerce & CMS Platform', tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQLite'], category: 'fullstack', image: '/Projects/LAKUM.png', github: 'https://github.com/MuaddhAlsway/LAKUMPremiumVersion.git', live: 'https://lakumartspace.infinityfree.me/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-fullstackdevelopment-php-activity-7422335009077956608-Bmmv?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  
  // HTML/CSS/JavaScript Projects
  { id: 13, name: 'KOFFEE CHERRY', description: 'Coffee business website', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/CoffeeCherry.png', github: 'https://github.com/3sistercompany/CoffeeCherry-Premium-Version.git', live: 'https://3sistercompany.github.io/CoffeeCherry-Premium-Version/EnglishVersionHome.html' },
  { id: 14, name: 'Adidas Clone', description: 'E-commerce sportswear', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/adidas.png', github: 'https://github.com/MuaddhAlsway/E-Commernce-Clone.git', live: 'https://muaddhalsway.github.io/E-Commernce-Clone/public/index.html', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-javascript-html5-activity-7405071482764349440-q7HX?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 15, name: 'Book Store', description: 'Responsive book website', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Book.png', github: 'https://github.com/MuaddhAlsway/-Responsive-Book-Website.git', live: 'https://muaddhalsway.github.io/-Responsive-Book-Website/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_html-css-javascript-activity-7354115855955226624-J1B' },
  { id: 16, name: 'Alert Fashion', description: 'Fashion e-commerce', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Alert.png', github: 'https://github.com/MuaddhAlsway/Alert-Fashion.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-frontend-html-activity-7337568780270673920-UFbJ?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 17, name: 'Apple Clone', description: 'Pixel-perfect Apple website', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Apple.png', github: 'https://github.com/MuaddhAlsway/Apple.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_project-update-apple-front-end-study-activity-7258401590187876352-5S5i/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 18, name: 'Ford Clone', description: 'Automotive website', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Ford.png', github: 'https://github.com/MuaddhAlsway/Ford-Website-Clone.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_frontenddevelopment-webdevelopment-htmlcssjavascript-activity-7334953265102499843-Ur4P' },
  { id: 19, name: 'Pizza Clone', description: 'Pizza ordering website', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Pizza.png', github: 'https://github.com/MuaddhAlsway/Project-Challenge-Pizza-Website.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_frontenddevelopment-responsivedesign-javascript-activity-7325558986169077760-w5jL' },
  { id: 20, name: 'ArchDot Studio', description: 'Architectural studio landing', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/ArchDotStudio.png', github: 'https://github.com/MuaddhAlsway/-ArchDot-Studio', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_frontend-webdevelopment-html-activity-7345708317618393088--NoZ' },
  { id: 21, name: 'Construction Clone', description: 'Construction company site', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Constructor.png', github: 'https://github.com/MuaddhAlsway/-Responsive-Construction-Website', live: 'https://muaddhalsway.github.io/-Responsive-Construction-Website/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-frontenddevelopment-javascript-activity-7368762233566265345-qfLo' },
  { id: 22, name: 'Walthome Clone', description: 'Real estate website', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/HomeWe;.png', github: 'https://github.com/MuaddhAlsway/walthomeClonePremium.git', live: 'https://muaddhalsway.github.io/walthomeClonePremium/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_frontenddevelopment-webdesign-webdevelopment-activity-7380672744453165056-0JoY' },
  { id: 23, name: 'Job Portal', description: 'Job listings platform', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/JSTACK.png', github: 'https://github.com/MuaddhAlsway/JSTACK-Job-Portal-Website-main.git', live: 'https://muaddhalsway.github.io/JSTACK-Job-Portal-Website-main/', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-frontenddevelopment-html-activity-7385641249783021569-GuKR' },
  { id: 24, name: 'Amazon Clone', description: 'E-commerce platform', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Amazon.png', github: 'https://github.com/MuaddhAlsway/JS---Amazon-Clone', live: 'https://muaddhalsway.github.io/JS---Amazon-Clone/amazon.html', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_javascript-html-css-activity-7393386265561321472-bGhc' },
  { id: 25, name: 'PayPal Clone', description: 'Payment platform', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Paypal.png', github: 'https://github.com/MuaddhAlsway/Paypal.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-frontend-portfolioproject-activity-7301546575229554688-eeLV/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 26, name: 'British Council Clone', description: 'Educational institution', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Britich Council.png', github: 'https://github.com/MuaddhAlsway/Britich-Council.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_frontenddevelopment-webdevelopment-html-activity-7322553065553698818-Ihlb/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 27, name: 'Airbnb Clone', description: 'Travel booking platform', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Airbnb.png', github: 'https://github.com/MuaddhAlsway/Airbnb.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-html-css-activity-7268924770082000896-O8A7/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 28, name: 'H&M Clone', description: 'Fashion retail', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/HM.png', github: 'https://github.com/MuaddhAlsway/HM.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-frontend-html-activity-7291376258486087682-fUNN/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 29, name: 'Udemy Clone', description: 'Online learning platform', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Udemy.png', github: 'https://github.com/MuaddhAlsway/Udemy.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_frontend-html-css-activity-7279456674757681152-359f?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 30, name: 'Uber Clone', description: 'Ride-sharing app', tech: ['HTML', 'CSS', 'JavaScript'], category: 'htmlcssjs', image: '/Projects/Uber.png', github: 'https://github.com/MuaddhAlsway/Uber.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-html-css-activity-7311701650274938880-ZZQZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  
  // HTML/CSS Only Projects
  { id: 31, name: 'WeGo Clone UI', description: 'Travel platform UI', tech: ['HTML', 'CSS'], category: 'htmlcss', image: '/Projects/wego.png', github: 'https://github.com/MuaddhAlsway/Wego.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-html-css-activity-7246321784977825793-k2K1/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq88' },
  { id: 32, name: 'Netflix Clone UI', description: 'Streaming platform UI', tech: ['HTML', 'CSS'], category: 'htmlcss', image: '/Projects/Netflix-Ui.png', github: 'https://github.com/MuaddhAlsway/Netflix...git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-html-css-activity-7202544422658449408-BvH0/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 33, name: 'Spotify Clone UI', description: 'Music platform UI', tech: ['HTML', 'CSS'], category: 'htmlcss', image: '/Projects/spotify.png', github: 'https://github.com/MuaddhAlsway/Spotify', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_project-update-spotify-front-end-study-activity-7235613509894447104-4_zb/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 34, name: 'Facebook Clone', description: 'Social media UI', tech: ['HTML', 'CSS'], category: 'htmlcss', image: '/Projects/Facebook.png', github: 'https://github.com/MuaddhAlsway/Spotify.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_project-update-spotify-front-end-study-activity-7235613509894447104-4_zb?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 35, name: 'LinkedIn Clone', description: 'Professional network UI', tech: ['HTML', 'CSS'], category: 'htmlcss', image: '/Projects/Linkeidn.png', github: 'https://github.com/MuaddhAlsway/Linkedin.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_webdevelopment-html-css-activity-7223791959562186753-cNjY?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  
  // C Programming Projects
  { id: 35, name: 'Calendar', description: 'Event management system', tech: ['C', 'File Handling'], category: 'c', image: '/Projects/C/Calender.png', github: 'https://github.com/MuaddhAlsway/-Online-Calendar-Using-C.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_cprogramming-softwareengineering-learningbydoing-activity-7365871724539670528-YTjP' },
  { id: 36, name: 'Student Management System', description: 'File handling application', tech: ['C', 'Data Structures'], category: 'c', image: '/Projects/C/Student managment system.png', github: 'https://github.com/MuaddhAlsway/management-student-system.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_cprogramming-studentmanagementsystem-filehandling-activity-7401421347341656064-sHVK?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 37, name: 'Bookstore', description: 'Publishing platform console app', tech: ['C', 'Algorithms'], category: 'c', image: '/Projects/C/BookStore.png', github: 'https://github.com/MuaddhAlsway/Deep-Dive-by-C-BookStore.git', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_cprogramming-consoleapp-systemprogramming-activity-7328817085197746179-ITbb' },
  { id: 38, name: 'Form Intake', description: 'Hospital intake form system', tech: ['C', 'File Handling'], category: 'c', image: '/Projects/C/Form Intake.png', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_cprogramming-softwaredevelopment-programmingprojects-activity-7326336029269864448-86ry?utm_source=share&utm_medium=member_desktop&rcm=ACoAADejAqQBo4IKkDbZQ2uIFfqpjS0OHOJntq8' },
  { id: 39, name: 'Weather Reporter', description: 'Weather display program', tech: ['C', 'Data Processing'], category: 'c', image: '/Projects/C/SimpleWeather.png', linkedin: 'https://www.linkedin.com/posts/muaddh-alsway_frontenddevelopment-webdevelopment-htmlcssjavascript-activity-7334953265102499843-Ur4P' }
];

const categories = [
  { id: 'all', name: 'All Projects', count: 40 },
  { id: 'fullstack', name: 'Full Stack', count: 11 },
  { id: 'htmlcssjs', name: 'HTML/CSS/JS', count: 19 },
  { id: 'htmlcss', name: 'HTML/CSS', count: 5 },
  { id: 'c', name: 'C Programming', count: 5 }
];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-[#0f0f0f]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-[#e8ab61]">Portfolio</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of {projects.length} projects showcasing my journey in web development and programming
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-[#e8ab61] text-[#0f0f0f]'
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isEvenRow = Math.floor(index / 3) % 2 === 0;
            const animationDirection = isEvenRow ? 30 : -30;
            
            return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: animationDirection }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="group backdrop-blur-md bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#e8ab61]/50 transition-all duration-300 hover:scale-105"
            >
              {/* Image Container */}
              <div className="relative w-full h-48 bg-gray-900 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content Container */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#e8ab61] transition-colors flex-1">
                    {project.name}
                  </h3>
                  <div className="flex gap-2 ml-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/5 hover:bg-[#e8ab61]/20 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4 text-[#e8ab61]" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/5 hover:bg-[#e8ab61]/20 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4 text-[#e8ab61]" />
                      </a>
                    )}
                    {project.linkedin && (
                      <a
                        href={project.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/5 hover:bg-[#e8ab61]/20 transition-colors"
                        title="LinkedIn Post"
                      >
                        <svg className="w-4 h-4 text-[#e8ab61]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
                
                <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#e8ab61]/10 text-[#e8ab61] rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
