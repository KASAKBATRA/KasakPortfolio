import React from 'react';
import TiltCard from './TiltCard';

const JOURNEY_ITEMS = [
  {
    period: 'Sep 2026 to now',
    role: 'Young Professional, Data Analytics & Visualisation',
    organization: 'C&AG of India, RDAC (Railway Wing)',
    description:
      'Designed an Excel dashboard prototype, developed data collection toolkits, standardised application names with Python and Excel, built a React office mapping portal and compiled datasets and training records.',
  },
  {
    period: 'Jul to Sep 2026',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science',
    description:
      'Trained students in Python, C, C++, Java, SQL and data analytics, and taught data science, machine learning, DSA, IoT, operating systems and databases through lectures and labs.',
  },
  {
    period: 'Jan to Jul 2026',
    role: 'Data Analytics Intern',
    organization: 'Office of the C&AG of India (CDMA)',
    description:
      'Built KNIME workflows for validation, anomaly detection, duplicates and reconciliation, created REST APIs moving data into AWS S3, ran SQL analysis and evaluated LLMs and vision language models.',
  },
  {
    period: '2022 to 2026',
    role: 'B.Tech, Artificial Intelligence & Data Science',
    organization: 'Dr. Akhilesh Das Gupta Institute of Professional Studies · 94.5%',
    description: 'Before this: CBSE Class XII 89% (2022) and Class X 84% (2020).',
  },
];

const Experience: React.FC = () => {
  return (
    <section id="journey" className="bg-[#F0F1EF] text-[#16181A] pt-20 sm:pt-28 pb-12 sm:pb-16">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        <h2 className="font-display font-extrabold text-[46px] sm:text-[62px] lg:text-[74px] leading-[1] tracking-[-0.04em] text-[#16181A]">
          My journey
        </h2>

        <div className="mt-10 sm:mt-12 space-y-5">
          {JOURNEY_ITEMS.map((item) => (
            <TiltCard
              key={item.role}
              maxTilt={2.5}
              className="rounded-[20px] bg-white px-7 py-7 sm:px-9 sm:py-8"
            >
              <p className="text-[13.5px] font-medium text-[#6C7175]">{item.period}</p>
              <h3 className="mt-2 font-display font-extrabold text-[22px] sm:text-[26px] leading-[1.16] tracking-[-0.025em] text-[#16181A]">
                {item.role}
              </h3>
              <p className="mt-1.5 text-[14.5px] font-bold text-[#16181A]">{item.organization}</p>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#45494C]">{item.description}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;