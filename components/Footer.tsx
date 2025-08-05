import React from 'react';

const socialLinks = {
  blog: "https://hereandnowai.com/blog",
  linkedin: "https://www.linkedin.com/company/hereandnowai/",
  instagram: "https://instagram.com/hereandnow_ai",
  github: "https://github.com/hereandnowai",
  x: "https://x.com/hereandnow_ai",
  youtube: "https://youtube.com/@hereandnow_ai"
};

const SocialIcon: React.FC<{ type: keyof typeof socialLinks; 'aria-label': string }> = ({ type, 'aria-label': ariaLabel }) => {
  const icons: Record<keyof typeof socialLinks, React.ReactNode> = {
    blog: <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></>,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></>,
    github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>,
    x: <path d="m18 3-4.3 5.7 3.4 3.3-2.3 2-2.9-2.7-3.9 3.9H3l5.3-7.6L4.4 3h2.4l2.7 3.6 3.2-3.6H18zM8.5 15.8l6.1-8.1h-1.4L7 15.8h1.5z" />,
    youtube: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></>,
  };

  return (
    <a href={socialLinks[type]} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FFDF00] transition-colors" aria-label={ariaLabel}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        {icons[type]}
      </svg>
    </a>
  );
};

const Footer: React.FC = () => {
    return (
        <footer className="w-full text-center mt-auto py-6 text-gray-300 text-sm border-t border-[#FFDF00]/20 bg-[#002B2B]/60">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex justify-center items-center space-x-6 mb-4">
                  <SocialIcon type="blog" aria-label="HERE AND NOW AI Blog" />
                  <SocialIcon type="linkedin" aria-label="HERE AND NOW AI on LinkedIn" />
                  <SocialIcon type="instagram" aria-label="HERE AND NOW AI on Instagram" />
                  <SocialIcon type="github" aria-label="HERE AND NOW AI on GitHub" />
                  <SocialIcon type="x" aria-label="HERE AND NOW AI on X" />
                  <SocialIcon type="youtube" aria-label="HERE AND NOW AI on YouTube" />
                </div>
                <p className="font-semibold text-gray-200">Copyright &copy; 2024 HERE AND NOW AI - Artificial Intelligence Research Institute. All Rights Reserved.</p>
                <p className="mt-2 text-gray-400">Developed by Sivakumar Pandian [ AI Products Engineering Team ]</p>
                <p className="mt-3 text-sm italic text-gray-500">“designed with passion for innovation”</p>
            </div>
        </footer>
    );
}

export default Footer;
