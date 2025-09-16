import React from 'react';
import Section from './Section';
import { EXPERIENCE } from '../constants';
import { Experience as ExperienceType } from '../types';

const BriefcaseIcon = () => (
    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
    </svg>
);

const ExperienceItem: React.FC<{ item: ExperienceType; index: number }> = ({ item, index }) => {
  // Alternate alignment for desktop view: even indices on the right, odd on the left.
  const isRightAlignedOnDesktop = index % 2 === 0;

  return (
    // The container uses flexbox to position the card and a spacer.
    // On desktop, for odd items, it reverses the order to place the card on the left.
    <div className={`mb-8 flex justify-between items-center w-full ${!isRightAlignedOnDesktop ? 'md:flex-row-reverse' : ''}`}>
      
      {/* Invisible spacer for desktop layout */}
      <div className="hidden md:block w-5/12"></div>
      
      {/* Icon: Absolute position to sit on the timeline bar */}
      <div className="z-10 absolute left-4 md:left-1/2 transform -translate-x-1/2">
        <div className="bg-white w-10 h-10 rounded-full border-4 border-purple-500 flex items-center justify-center shadow-lg">
          <BriefcaseIcon />
        </div>
      </div>

      {/* Content Card */}
      <div className="bg-white rounded-xl shadow-lg w-full md:w-5/12 p-6 ml-12 md:ml-0 card-hover relative">
        {/* Arrow pointing towards the timeline bar */}
        <div 
          className={`hidden md:block absolute top-6 h-0 w-0 border-transparent border-solid border-y-8 ${
            !isRightAlignedOnDesktop 
              ? 'border-l-8 border-l-white left-full'   // Arrow for left-aligned cards
              : 'border-r-8 border-r-white right-full'  // Arrow for right-aligned cards
          }`}
        ></div>

        <p className="text-sm text-gray-500 mb-1">{item.dates}</p>
        <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
        <p className="text-purple-600 font-semibold mb-3">{item.company}</p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          {item.description.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Experience: React.FC = () => {
  return (
    <Section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Work Experience</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">A timeline of my professional journey and accomplishments.</p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full mt-4"></div>
        </div>
        
        <div className="relative">
          {/* Central Timeline Bar */}
          <div className="absolute top-0 left-4 md:left-1/2 w-0.5 h-full bg-purple-200 transform md:-translate-x-1/2"></div>
          
          {EXPERIENCE.map((item, index) => (
            <ExperienceItem 
              key={item.id} 
              item={item} 
              index={index}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
