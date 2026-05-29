import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Generative AI & LLMs',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
        </svg>
      ),
      skills: [
        { name: 'LangChain & LangGraph', level: 95 },
        { name: 'RAG Pipelines & Vector DBs', level: 95 },
        { name: 'OpenAI / GPT-4o / Claude', level: 90 },
        { name: 'CrewAI & AutoGen', level: 85 },
        { name: 'Prompt Engineering', level: 90 },
        { name: 'Fine-tuning (LoRA/QLoRA)', level: 80 },
        { name: 'Hugging Face Transformers', level: 85 },
        { name: 'Model Evaluation & RAGAS', level: 80 },
      ],
    },
    {
      title: 'Cloud & Infrastructure',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        </svg>
      ),
      skills: [
        { name: 'AWS (ECS, RDS, S3, CloudFront)', level: 90 },
        { name: 'Azure (AKS, Data Factory)', level: 85 },
        { name: 'GCP (Dataproc, Vertex AI)', level: 90 },
        { name: 'Terraform / IaC', level: 90 },
        { name: 'Docker & Kubernetes', level: 85 },
        { name: 'CI/CD (GitHub Actions)', level: 85 },
        { name: 'FastAPI & Microservices', level: 88 },
        { name: 'PostgreSQL & Redis', level: 85 },
      ],
    },
    {
      title: 'Big Data & Data Engineering',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
      ),
      skills: [
        { name: 'Apache Hadoop / Spark', level: 95 },
        { name: 'PySpark', level: 90 },
        { name: 'Apache Kafka', level: 85 },
        { name: 'Apache Hive', level: 88 },
        { name: 'Airflow / Orchestration', level: 85 },
        { name: 'CDP / Cloudera', level: 90 },
        { name: 'Data Pipelines & ETL', level: 90 },
        { name: 'MLOps Pipelines', level: 85 },
      ],
    },
    {
      title: 'Tools & Platforms',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17l-1.596 2.216m3.596-1.997l1.596-2.216m0 0l1.596 2.216m-1.596-2.216l-1.596 2.216M12 8.25V6m0 0l-3 3m3-3l3 3m-7.5 9.75h12A2.25 2.25 0 0021.75 18V6A2.25 2.25 0 0019.5 3.75h-12A2.25 2.25 0 005.25 6v12a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'VS Code / JetBrains', level: 88 },
        { name: 'Jupyter Notebooks', level: 85 },
        { name: 'Linux / Shell Scripting', level: 88 },
        { name: 'Python', level: 95 },
        { name: 'Node.js / JavaScript', level: 80 },
        { name: 'Next.js / React', level: 80 },
        { name: 'RESTful APIs', level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle">Technologies I work with on a daily basis</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="glass-card p-6 md:p-8 hover-lift">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-primary-400 font-medium">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-500 to-purple-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;