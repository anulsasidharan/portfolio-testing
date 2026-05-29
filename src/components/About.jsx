import React from 'react';

const About = () => {
  const highlights = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
        </svg>
      ),
      title: 'AI/ML Engineering',
      desc: 'Expert in LangChain, LangGraph, RAG pipelines, and multi-agent systems for production GenAI.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        </svg>
      ),
      title: 'Cloud & Infrastructure',
      desc: 'Multi-cloud expert (AWS, Azure, GCP) with Terraform IaC, Docker, and Kubernetes.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      ),
      title: 'Big Data Engineering',
      desc: 'Hadoop, Spark, Kafka, Hive, PySpark — architecting enterprise-scale data platforms.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">Senior Data Engineer & AI Solutions Architect</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              I'm an <span className="text-white font-semibold">AI Product Engineer</span> and Technology Architect
              with over <span className="text-primary-400 font-semibold">14 years</span> of experience in big data,
              cloud engineering, and generative AI. I specialize in designing and securing enterprise-scale
              multi-cloud architectures across <span className="text-white font-semibold">Azure, AWS, and GCP</span>.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Demonstrated success in delivering production-ready AI and data platforms by leveraging
              generative AI, LangChain-based LLM integration, and vector databases including FAISS and Pinecone.
              Expert in Infrastructure as Code using Terraform and CI/CD automation via Azure DevOps and
              GitHub Actions, achieving <span className="text-primary-400 font-semibold">40% reduction</span> in
              manual intervention through automation.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Experienced in building high-availability, AI-driven data ecosystems using Databricks,
              Kubernetes (AKS/GKE/EKS), and RAG pipelines for advanced retrieval and reasoning,
              ensuring <span className="text-primary-400 font-semibold">99% system uptime</span> and enhanced
              data pipeline efficiency.
            </p>
          </div>

          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6">Quick Facts</h3>
            <div className="space-y-4">
              {[
                { label: '📍 Location', value: 'Greater Toronto Area, Canada' },
                { label: '🎓 Education', value: 'B.Tech, Telecommunications, Kerala University' },
                { label: '💼 Current Role', value: 'AI Product Engineer at Engagesphere' },
                { label: '🌐 Languages', value: 'English, Malayalam, Hindi' },
                { label: '🏆 Certifications', value: 'Azure Data, Docker, ITIL, Cloudera' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 text-sm">{item.label}</span>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <div
              key={i}
              className="glass-card p-6 hover-lift group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-4 group-hover:bg-primary-500/20 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;