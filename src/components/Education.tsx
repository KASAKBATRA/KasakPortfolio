import React from 'react';
import TiltCard from './TiltCard';

const BEYOND_ITEMS = [
  {
    title: 'NPTEL, top 2%',
    description: 'Business Analytics & Data Mining with R, 2025',
  },
  {
    title: 'EPAM Scholar',
    description: '2024–25',
  },
  {
    title: 'IBM Summer Training',
    description: 'Machine learning, deep learning, generative AI and IBM Cloud, 2024',
  },
  {
    title: 'Graphics Head, NSS',
    description: 'Visual design for the National Service Scheme',
  },
  {
    title: 'Hackathon mentor',
    description: 'Guided 15+ teams at Codeveda',
  },
  {
    title: 'Volunteer',
    description: 'Khelo India Para Games',
  },
];

const TOOLBOX_LINE =
  'Python, SQL, R, Java, C, JavaScript, React, HTML, CSS · Excel, Power BI, KNIME, ETL · NumPy, Pandas, GeoPandas, Scikit-learn, Matplotlib, OpenCV · AWS S3, MySQL, Neon · Git, GitHub, VS Code, Cursor, GitHub Copilot, Claude';

const Education: React.FC = () => {
  return (
    <section className="bg-[#F0F1EF] text-[#16181A] pt-10 sm:pt-14 pb-20 sm:pb-28">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        <h2 className="font-display font-extrabold text-[46px] sm:text-[62px] lg:text-[74px] leading-[1] tracking-[-0.04em] text-[#16181A]">
          Beyond the day job
        </h2>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BEYOND_ITEMS.map((item) => (
            <TiltCard
              key={item.title}
              className="rounded-[20px] bg-white px-7 py-7 min-h-[175px] flex flex-col justify-start"
            >
              <h3 className="font-display font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] text-[#16181A]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.55] text-[#45494C]">{item.description}</p>
            </TiltCard>
          ))}
        </div>

        {/* Toolbox single clean line */}
        <div className="mt-16 sm:mt-20">
          <h3 className="font-display font-extrabold text-[24px] sm:text-[26px] tracking-[-0.025em] text-[#16181A]">
            Toolbox
          </h3>
          <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#35393C] max-w-[1060px]">
            {TOOLBOX_LINE}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
