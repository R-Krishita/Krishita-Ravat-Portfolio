import React from 'react';
import { FaBriefcase } from 'react-icons/fa';

const Experience = () => {
  return (
    <section id="experience" className="bg-slate-800 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
        </div>

        <article className="bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-700 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 text-cyan-400">
                <FaBriefcase size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Research Intern (Machine Learning)</h3>
                <p className="text-cyan-400 font-medium">Space Applications Centre (SAC), ISRO, Ahmedabad</p>
              </div>
            </div>
            <span className="text-sm text-gray-400">June 2026 – December 2026</span>
          </div>

          <p className="text-gray-400 text-sm mb-5">
            Python, PyTorch, Polars, Random Forest, LSTM, Sentinel-1 and Sentinel-2
          </p>
          <a
            href="https://drive.google.com/drive/folders/1LZDOiVgsaPUBydh3lO_DWwQxdMebvWHc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-cyan-400 hover:text-cyan-300 underline underline-offset-4 mb-5"
          >
            View internship certificates and LOR
          </a>
          <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
            <li>
              Built an end-to-end crop harvest detection and prediction pipeline—from heuristic engine to Random Forest to LSTM—using Sentinel-2 NDVI and Sentinel-1 SAR across five districts and five years of data (2021–2025), with Anand, Gujarat as the primary study area.
            </li>
            <li>
              Developed a Random Forest harvest classifier (AUC 0.93, F1 0.88 on held-out 2025) and an Optuna-tuned LSTM (RMSE 8.8 days, MAE 6.2 days, R² 0.54) that predicts harvest timing 30–45 days in advance.
            </li>
            <li>
              Addressed monsoon cloud gaps with SAR-derived indices and scaled processing to approximately 100 km² using Polars and batch Parquet workflows.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default Experience;
