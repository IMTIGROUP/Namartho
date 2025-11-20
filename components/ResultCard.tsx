
import React from 'react';
import { NameDetails } from '../types';
import { Scroll, User, Globe, Sparkles, History, Moon, Stars } from 'lucide-react';

interface ResultCardProps {
  data: NameDetails;
  originalQuery: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ data, originalQuery }) => {
  return (
    <div className="max-w-3xl mx-auto mt-10 p-4 animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-teal-50 to-white p-8 border-b border-slate-100 text-center">
            <h2 className="text-gray-500 uppercase tracking-wider text-sm font-semibold mb-2">Analysis for "{originalQuery}"</h2>
            <h1 className="text-5xl font-bold text-teal-800 font-bengali mb-2">{data.banglaSpelling}</h1>
            <p className="text-2xl text-gray-600 font-bengali">{data.meaning}</p>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          
          {/* Origin & Rashi Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-orange-50 p-5 rounded-xl border border-orange-100">
              <div className="flex items-center gap-2 mb-3 text-orange-800">
                <Globe size={20} />
                <h3 className="font-bold text-lg font-bengali">উৎস (Origin)</h3>
              </div>
              <p className="text-gray-700 font-bengali text-lg">{data.origin}</p>
            </div>

            <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100">
              <div className="flex items-center gap-2 mb-3 text-indigo-800">
                <Moon size={20} />
                <h3 className="font-bold text-lg font-bengali">রাশি (Rashi)</h3>
              </div>
              <p className="text-gray-700 font-bengali text-lg">{data.rashi}</p>
            </div>
          </div>

          {/* Traits & Rashifol */}
           <div className="space-y-6">
              <div className="bg-purple-50 p-5 rounded-xl border border-purple-100">
                <div className="flex items-center gap-2 mb-3 text-purple-800">
                  <Sparkles size={20} />
                  <h3 className="font-bold text-lg font-bengali">ব্যক্তিত্ব (Traits)</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.personalityTraits.map((trait, idx) => (
                    <span key={idx} className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-medium shadow-sm border border-purple-100 font-bengali">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                <div className="flex items-center gap-2 mb-3 text-blue-800">
                  <Stars size={20} />
                  <h3 className="font-bold text-lg font-bengali">রাশিফল (Rashifol)</h3>
                </div>
                <p className="text-gray-700 font-bengali text-lg leading-relaxed">
                  {data.rashifol}
                </p>
              </div>
           </div>


          {/* History Section */}
          <div className="relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-teal-200 rounded-full"></div>
            <div className="pl-6">
              <div className="flex items-center gap-2 mb-3 text-teal-800">
                <History size={22} />
                <h3 className="font-bold text-xl font-bengali">ইতিহাস (History)</h3>
              </div>
              <p className="text-gray-700 leading-relaxed font-bengali text-lg text-justify">
                {data.history}
              </p>
            </div>
          </div>

          {/* Famous People Section */}
          <div>
            <div className="flex items-center gap-2 mb-5 pb-2 border-b border-gray-100 text-slate-800">
              <User size={22} />
              <h3 className="font-bold text-xl font-bengali">বিখ্যাত ব্যক্তিবর্গ (Famous People)</h3>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {data.famousPeople.map((person, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xl group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 font-bengali">{person.name}</h4>
                    <p className="text-gray-600 text-sm font-bengali">{person.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
