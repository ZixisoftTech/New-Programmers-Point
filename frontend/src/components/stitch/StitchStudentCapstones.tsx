'use client';

import React from 'react';

export default function StitchStudentCapstones() {
  const projects = [
    {
      category: 'Web Application',
      deployedOn: 'Deployed on Render & AWS',
      title: 'SaaS Multi-Tenant Project Management Suite',
      description:
        'Role-based workspace hierarchy, real-time collaboration with WebSockets, Kanban drag-and-drop boards, automated Slack notifications, and Stripe billing webhooks.',
      stack: ['Next.js 14', 'Node.js', 'PostgreSQL', 'Prisma', 'Docker', 'TailwindCSS'],
      github: 'https://github.com/programmerspoint/saas-project-management',
      demo: 'https://preview-saas.programmerspoint.in',
    },
    {
      category: 'Distributed Backend',
      deployedOn: 'Dockerized K8s Cluster',
      title: 'FinTech Payment & Banking Microservices Engine',
      description:
        'High-throughput double-entry ledger service with idempotent transaction guarantees, distributed locking, Kafka event streams, and Redis cache invalidation.',
      stack: ['Java 21', 'Spring Boot 3', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Grafana'],
      github: 'https://github.com/programmerspoint/fintech-payment-engine',
      demo: 'https://preview-fintech.programmerspoint.in',
    },
    {
      category: 'Data Analytics & BI',
      deployedOn: 'Snowflake + Power BI',
      title: 'Omnichannel Retail Intelligence & Demand Forecasting',
      description:
        'Automated ETL pipelines ingesting 2.4M point-of-sale records, predictive inventory degradation modeling, and executive KPI dashboards with dynamic drill-downs.',
      stack: ['Python', 'Snowflake', 'Power BI DAX', 'Airflow', 'SQL', 'Statsmodels'],
      github: 'https://github.com/programmerspoint/retail-intelligence-bi',
      demo: 'https://preview-analytics.programmerspoint.in',
    },
    {
      category: 'Generative AI',
      deployedOn: 'FastAPI + Vector DB',
      title: 'Healthcare Diagnostic Assistant using Medical LLMs',
      description:
        'RAG architecture indexing 15,000 clinical research papers with semantic chunking, Pinecone vector embeddings, citation generation, and hallucination guardrails.',
      stack: ['Python', 'LangChain', 'Pinecone', 'FastAPI', 'Docker', 'LlamaIndex'],
      github: 'https://github.com/programmerspoint/healthcare-rag-agent',
      demo: 'https://preview-healthai.programmerspoint.in',
    },
  ];

  const openEnquiry = (projectName: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: `Student Capstone Code Review: ${projectName}`,
            course: projectName,
            intention: 'demo',
          },
        })
      );
    }
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface" id="student-capstones">
      <div className="max-w-[1240px] mx-auto px-gutter space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
          <div>
            <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
              APPLIED ARCHITECTURES
            </span>
            <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold mt-0.5">
              Real-World Projects Built by Our Students
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-text-muted mt-1 max-w-2xl leading-relaxed">
              We do not build toy calculators or to-do apps. Every student graduates with production-deployable portfolios inspected by senior architects.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEnquiry('All Student Repositories')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-white text-primary font-label-md text-xs font-semibold shadow-2xs hover:bg-surface-container-low transition-colors border border-subtle self-start md:self-auto cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">folder_special</span>
            <span>View Complete GitHub Repositories</span>
          </button>
        </div>

        {/* 4 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-surface-white p-3.5 sm:p-5 rounded-xl shadow-xs hover:shadow-md transition-shadow space-y-2 flex flex-col justify-between border border-subtle"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-label-badge uppercase tracking-wider px-2 py-0.5 rounded bg-surface-container text-primary font-bold text-[10px]">
                    {proj.category}
                  </span>
                  <span className="font-body-sm text-text-muted">{proj.deployedOn}</span>
                </div>

                <h3 className="font-headline-sm text-lg sm:text-headline-sm text-primary font-bold">
                  {proj.title}
                </h3>

                <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                  {proj.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="font-label-badge text-[10px] px-2 py-0.5 rounded bg-surface-container-low text-primary font-medium border border-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-subtle flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => openEnquiry(proj.title)}
                  className="inline-flex items-center gap-1.5 text-xs text-primary font-bold hover:underline cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">terminal</span>
                  <span>Inspect Architecture &amp; Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => openEnquiry(proj.title)}
                  className="inline-flex items-center gap-1 text-xs text-brand-red font-bold hover:underline cursor-pointer"
                >
                  <span>Live Demo</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
