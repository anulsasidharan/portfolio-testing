import React, { useState } from 'react';

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const experiences = [
    {
      company: 'Engagesphere Technology Private Limited',
      role: 'AI Product Engineer',
      period: 'December 2025 - Present',
      location: 'Remote',
      highlights: [
        'Designed and deployed production-grade GenAI applications leveraging LangChain, LangGraph, OpenAI GPT-4o, and Anthropic Claude for content moderation, MLOps automation, and marketing intelligence.',
        'Architected end-to-end RAG pipelines with vector databases (Pinecone, Chroma), embedding optimization, hybrid search strategies, and RAGAS evaluation frameworks to reduce hallucinations.',
        'Engineered MLOps platform features including visual pipeline builders, real-time cost estimation, multi-cloud model routing, evaluation dashboards, and human-in-the-loop review workflows.',
        'Implemented prompt engineering best practices, LLM guardrails, output validation frameworks, and policy-aware similarity search for production-grade AI reliability.',
        'Deployed cloud infrastructure on AWS (ECS Fargate, RDS, S3, ElastiCache) and GCP using Terraform, Docker, and GitHub Actions CI/CD.',
      ],
    },
    {
      company: 'Tech Mahindra',
      role: 'Technology Specialist – AI, Big Data & Cloud Modernization',
      period: 'December 2022 - November 2025',
      location: 'Ontario, Canada',
      highlights: [
        'Led enterprise Big Data modernization and cloud transformation for banking platforms across on-prem and GCP environments.',
        'Directed end-to-end modernization of enterprise Big Data/AI infrastructure migrating on-premises EDL to EDLR platform.',
        'Orchestrated multi-cloud connectivity and governance using Terraform-driven Infrastructure-as-Code aligned with Zero Trust and NIST controls.',
        'Developed and automated high-availability data ecosystems streamlining cluster provisioning, performance tuning, and AI/ML workload integration.',
        'Built and optimized Hive, PySpark, and Kafka pipelines supporting analytics and ML workloads with advanced performance tuning.',
        'Automated monitoring, DR, backup, and admin workflows using Python, REST APIs, BDR, and distcp.',
      ],
    },
    {
      company: 'Tavant Technologies (Booking.com Contract)',
      role: 'Associate Technical Architect',
      period: 'September 2021 - September 2022',
      location: 'Bangalore, India',
      highlights: [
        'Built Python automation to administer, monitor, and optimize large-scale, multi-tenant Hadoop clusters supporting enterprise data, analytics, and ML workloads.',
        'Used Python-driven load analysis, resource usage modeling, and automated configuration checks to improve system reliability and balance workloads.',
        'Developed Python scripts and workflow tooling to support disaster recovery processes and validate RPO/RTO objectives.',
        'Collaborated with engineering teams to troubleshoot critical issues across Hadoop ecosystem tools.',
      ],
    },
    {
      company: 'Allianz Technology',
      role: 'Senior Analyst Application Operations (Hadoop Engineer)',
      period: 'April 2016 - September 2021',
      location: 'Trivandrum, India',
      highlights: [
        'Managed multiple secure clusters across TEST, DEV, ANALYTICS, and PROD environments with 99.9% uptime.',
        'Enabled secure Kerberized interfaces (Hue, Hive) for enterprise-grade security compliance.',
        'Built and maintained automation for inter-cluster data migration and backup.',
        'Created monitoring solutions to track job performance, detect anomalies, and automate cluster health checks.',
        'Administered HDFS quotas, ACLs, and resource pool optimization.',
      ],
    },
    {
      company: 'AON Services India Private Limited',
      role: 'Software Engineer II',
      period: 'May 2015 - April 2016',
      location: 'Chennai, India',
      highlights: [
        'Deployed and managed Hadoop clusters supporting enterprise-grade workloads in production and analytics environments.',
        'Led data backup automation and cross-data-center replication initiatives.',
        'Developed fair scheduling with static and dynamic resource pools.',
        'Enabled Kerberos-based authentication and SSL-based secure communication.',
      ],
    },
    {
      company: 'Kreara Solutions Pvt. Ltd.',
      role: 'Senior Big Data Engineer',
      period: 'June 2014 - March 2015',
      location: 'Thiruvananthapuram, India',
      highlights: [
        'Automated routine activities using Python/Shell scripting, reducing manual intervention by 60%.',
        'Developed validation scripts for cluster health checks before and after patching.',
        'Designed and implemented a custom search relevance algorithm that improved query response times by 40%.',
      ],
    },
    {
      company: 'Mirox Cyber Security & Technology Pvt Ltd',
      role: 'Big Data Engineer',
      period: 'April 2012 - May 2014',
      location: 'Technopark, Trivandrum',
      highlights: [
        'Designed and deployed Hadoop clusters from scratch with robust configuration and high availability.',
        'Developed automation scripts for routine maintenance, service checks, log rotation, and backup scheduling.',
        'Contributed to operational stability and scalability by collaborating with infrastructure and security teams.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">14+ years of industry expertise</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Company List */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="glass-card p-2 sticky top-24">
              {experiences.map((exp, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                    activeIndex === idx
                      ? 'bg-primary-600/20 text-primary-300 border-l-2 border-primary-500'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/30'
                  }`}
                >
                  <div className="text-sm font-medium">{exp.company}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{exp.period}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="glass-card p-6 md:p-8 animate-fade-in" key={activeIndex}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">{experiences[activeIndex].role}</h3>
                  <p className="text-primary-400 font-medium">{experiences[activeIndex].company}</p>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-slate-400">{experiences[activeIndex].period}</span>
                  <span className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-300 text-xs">
                    {experiences[activeIndex].location}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {experiences[activeIndex].highlights.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                    <p className="text-slate-300 leading-relaxed text-sm md:text-base">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;