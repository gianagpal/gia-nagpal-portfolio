import React from 'react';
import { FileText, Download,Eye, Award, GraduationCap, ScrollText } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const DOCUMENTS = [
  {
    title: 'Resume',
    description: 'Download my current resume with technical skills, projects, and experience.',
    href: '/documents/Gia_Nagpal_Tech_Resume.pdf',
    icon: FileText,
  },
  // {
  //   title: 'Cover Letter',
  //   description: 'A sample cover letter tailored for software development and internship roles.',
  //   href: '/documents/Gia_Nagpal_coverletter.pdf',
  //   icon: ScrollText,
  // },
  {
    title: 'Transcript',
    description: 'View my academic transcript and coursework progress.',
    href: '/documents/Gia_Nagpal_transcript.pdf',
    icon: GraduationCap,
  },
  {
    title: "Dean's Honour List",
    description: "Download my Dean's Honour List recognition letter.",
    href: '/documents/Gia_Nagpal_Dean_letter.pdf',
    icon: Award,
  },
];
const Documents = () => {
  const [ref, visible] = useInView(0.15);

  return (
    <section
      id="documents"
      data-testid="documents-section"
      className="relative py-24 bg-paper overflow-hidden"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] blur-3xl opacity-5 pointer-events-none rounded-full"
        style={{ background: 'radial-gradient(circle, #2738F5, #06b6d4)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-3">
            Supporting Documents
          </p>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold text-white">
            Documents
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-blue-brand" />
          <p className="mt-5 text-slate-400 max-w-2xl mx-auto font-dm-sans leading-relaxed">
            Supporting documents that reflect my academic progress, professional preparation,
            and achievements.
          </p>
        </div>

        <div
          ref={ref}
          className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {DOCUMENTS.map((doc, i) => {
            const Icon = doc.icon;

            return (
              <div
                key={doc.title}
                className={`glass-card rounded-2xl p-6 border border-slate-800/60 group hover:-translate-y-2 transition-all duration-700 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-950/40 border border-blue-800/30 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-blue-brand" />
                </div>

                <h3 className="text-xl font-outfit font-semibold text-white mb-3 group-hover:text-blue-brand-light transition-colors duration-200">
                  {doc.title}
                </h3>

                <p className="text-slate-400 text-sm font-dm-sans leading-relaxed mb-6">
                  {doc.description}
                </p>

                <div className="flex flex-col gap-3">
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-brand hover:bg-blue-brand-light text-white text-sm font-dm-sans font-medium transition-colors duration-200"
                  >
                    <Eye size={16} />
                    Preview
                  </a>

                  <a
                    href={doc.href}
                    download
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 hover:border-blue-brand/50 text-slate-300 hover:text-white text-sm font-dm-sans font-medium transition-colors duration-200"
                  >
                    <Download size={16} />
                    Download
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Documents;