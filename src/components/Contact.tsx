import React from 'react';

const Contact: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-[#14261F] text-[#F0F1EF] py-24 sm:py-32"
    >
      <div className="max-w-[960px] mx-auto px-6 sm:px-10 text-center">
        <h2 className="font-display font-extrabold text-[52px] sm:text-[72px] lg:text-[84px] leading-[0.98] tracking-[-0.045em] text-white">
          Say hello.
        </h2>

        <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.6] text-[#DCE1DD] max-w-[480px] mx-auto">
          Data, machine learning, teaching or a web project: tell me what you are working on.
        </p>

        <div className="mt-9">
          <a
            href="mailto:arorakasak2005@gmail.com"
            className="inline-flex items-center justify-center rounded-full bg-[#F0F1EF] text-[#16181A] px-9 py-4 text-[17px] sm:text-[19px] font-extrabold tracking-[-0.015em] hover:bg-white transition-colors min-h-[54px]"
          >
            arorakasak2005@gmail.com
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-7 text-[14.5px] font-medium text-[#DCE1DD]">
          <a
            href="https://www.linkedin.com/in/kasak-batra/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors py-1"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/KASAKBATRA"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors py-1"
          >
            GitHub
          </a>
          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Batra_Resume.pdf"
            className="hover:text-white transition-colors py-1"
          >
            Download résumé
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Contact;