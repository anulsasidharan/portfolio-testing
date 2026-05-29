import React, { useState } from 'react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: 'VidShield AI',
      subtitle: 'AI Video Intelligence & Content Moderation Platform',
      tags: ['LangGraph', 'GPT-4o', 'AWS', 'FastAPI', 'Next.js', 'Terraform', 'CI/CD'],
      description: 'Enterprise video intelligence platform with LangGraph multi-agent workflows, OpenAI GPT-4o integration, and Terraform IaC on AWS.',
      highlights: [
        'Designed and implemented a multimodal AI pipeline integrating computer vision, speech-to-text, and NLP models to analyze video content for toxicity, violence, and policy violations.',
        'Enabled context-aware analysis using multimodal fusion, combining visual, textual, and audio signals to improve detection accuracy and reduce false positives.',
        'Developed a LangGraph multi-agent workflow (Orchestrator → Content Analyzer → Safety Checker → Scene Classifier → Report Generator) using LangChain 0.2+ with GPT-4o and Whisper.',
        'Built scalable backend services and APIs for video ingestion, preprocessing (frame extraction, audio transcription), and model inference.',
        'Deployed on AWS (ECS Fargate, RDS Multi-AZ, CloudFront) with automated CI/CD pipelines.',
      ],
      links: {
        github: 'https://github.com/anulsasidharan',
        demo: '#',
      },
    },
    {
      title: 'Unified-RAG-Studio',
      subtitle: 'Production-Grade Generative AI & RAG Platform',
      tags: ['FastAPI', 'LangGraph', 'React', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
      description: 'End-to-end AI pipeline design, evaluation, and deployment platform with multi-agent orchestration.',
      highlights: [
        'Architected and developed a production-grade GenAI & RAG platform using FastAPI, LangGraph, React, PostgreSQL, Redis, and vector databases.',
        'Implemented advanced multi-agent orchestration workflows for document ingestion, chunking optimization, embedding evaluation, retrieval optimization, and guardrails.',
        'Built scalable cloud-native MLOps infrastructure with Docker, Kubernetes, CI/CD pipelines, observability dashboards, and automated deployment workflows.',
        'Engineered configurable RAG pipeline generation framework supporting multi-provider LLMs, embedding models, vector stores, and routing strategies.',
        'Implemented SSE-based progress tracking and human-in-the-loop (HITL) review capabilities.',
      ],
      links: {
        github: 'https://github.com/anulsasidharan',
        demo: '#',
      },
    },
    {
      title: 'Enterprise Data Modernization',
      subtitle: 'Big Data Platform Migration & Cloud Transformation',
      tags: ['GCP', 'Dataproc', 'Terraform', 'Hive', 'PySpark', 'Kafka', 'Airflow'],
      description: 'End-to-end migration of enterprise data lake from on-prem to modern cloud-native platform.',
      highlights: [
        'Led end-to-end migration of EDL to EDLR across DEV/UAT/PROD/DR environments for a major banking client.',
        'Developed Terraform-based IaC for automated provisioning and cloud standardization across GCP environments.',
        'Built Airflow DAGs for workflow orchestration and ML pipeline scheduling.',
        'Implemented IAM-based security and secure service authentication aligned with NIST standards.',
        'Tuned Spark jobs for scalability, performance, and resource optimization achieving 30% improvement.',
      ],
      links: {
        github: 'https://github.com/anulsasidharan',
      },
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900 opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">Production-ready AI and data engineering solutions</p>
        </div>

        {/* Project Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {projects.map((project, idx) => (
            <button
              key={idx}
              onClick={() => setActiveProject(idx)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeProject === idx
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25'
                  : 'glass-card text-slate-400 hover:text-white'
              }`}
            >
              {project.title}
            </button>
          ))}
        </div>

        {/* Project Content */}
        <div className="glass-card p-6 md:p-10 animate-fade-in" key={activeProject}>
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-3">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">{projects[activeProject].title}</h3>
              <p className="text-primary-400 font-medium mb-4">{projects[activeProject].subtitle}</p>
              <p className="text-slate-400 mb-6">{projects[activeProject].description}</p>

              <div className="space-y-3 mb-6">
                {projects[activeProject].highlights.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                    <p className="text-slate-300 text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={projects[activeProject].links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span className="text-sm">Source Code</span>
                </a>
                {projects[activeProject].links.demo && (
                  <a
                    href={projects[activeProject].links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span className="text-sm">Live Demo</span>
                  </a>
                )}
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="md:col-span-2">
              <div className="glass-card p-6">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {projects[activeProject].tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-slate-700/50 text-slate-300 rounded-lg text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Image Placeholder */}
                <div className="mt-6 aspect-video rounded-xl bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center border border-slate-700/50">
                  <svg className="w-12 h-12 text-primary-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;