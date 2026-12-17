<script setup lang="ts">
import { ref } from "vue";
import SendResumeDialog from "@/components/SendResumeDialog.vue";

const pdfUrl = "/assets/Faruk Zahra - CV - Resume.pdf";
const sendOpen = ref(false);

const skillGroups = [
  {
    name: "AI Engineering",
    items:
      "RAG (document ingestion, chunking, embeddings, vector retrieval), LLM Integration, Prompt Engineering, Semantic Kernel, Azure OpenAI, Model Context Protocol (MCP), AI Agents, Generative AI",
  },
  {
    name: "Backend",
    items:
      "Java 17, Java EE, Spring Boot, Spring Cloud, Spring Security, REST APIs, Microservices, Node.js, Python, FastAPI, PHP, OpenAPI 3, OpenFeign, OAuth2, JUnit 5, Mockito, MockMvc, Liquibase",
  },
  {
    name: "Frontend",
    items:
      "React, Next.js (App Router), React Native, Expo, Redux, TanStack Query, Vue.js 3, TypeScript, JavaScript, Pinia, Vue Router, Axios, Vite, HTML5, CSS3, jQuery, Vuetify, Design Systems, Flutter, Electron.js",
  },
  {
    name: "Data & Search",
    items:
      "PostgreSQL, Elasticsearch, MySQL, Oracle, DB2 9, SQLite, Relational Database Design, Multi-tenant Data Modeling, SQL Query Optimization",
  },
  {
    name: "Cloud & DevOps",
    items:
      "Google Cloud Platform (GKE, Pub/Sub, Cloud SQL, Cloud Storage, IAM), AWS (EC2, S3, RDS, Lambda, IAM), Azure (App Service, Blob Storage, Azure SQL, Functions, Entra ID), Docker, Kubernetes, CI/CD, Git, GitHub Actions",
  },
  {
    name: "Practices",
    items:
      "Software Architecture, System Design, Event-Driven Architecture, Clean Architecture, Code Review, Mentoring, Agile, Scrum, Performance Optimization, Automated Testing (Vitest, React Testing Library, Playwright), AI-Assisted Development (GitHub Copilot, Claude Code, Cursor, Codex)",
  },
];

const languages = [
  "Portuguese – Native",
  "English – C1 (Professional Working Proficiency)",
  "Arabic – Elementary",
];

const certifications = [
  "Oracle Certified Professional, Java EE 5 Web Component Developer",
  "Oracle Certified Professional, Java SE 6 Programmer",
  "IBM Certified Associate Developer – Lotus Notes and Domino 7",
  "IBM Certified Database Associate – DB2 9 Fundamentals",
  "SUN Certified Mobile Application Developer",
];

const previousRoles = [
  { title: "Java Specialist", company: "GVT", dates: "2007 – 2008" },
  { title: "Java Specialist", company: "Vivo", dates: "2005 – 2007" },
  { title: "Java Specialist", company: "Visionnaire", dates: "2004 – 2005" },
  { title: "Java Developer", company: "HSBC", dates: "2003 – 2004" },
];
</script>

<template>
  <div class="resume resume--lumen">
    <header class="header resume-header">
      <h1>Faruk Zahra</h1>
      <p class="title">Senior Full Stack Engineer</p>
      <p class="keywords">
        Staff / Principal Software Engineer | Solutions Architect | AI Engineering
      </p>
      <div class="contact">
        <span><i class="fa-solid fa-location-dot" /> Curitiba, PR, Brazil</span>
        <a href="mailto:farukz@gmail.com">
          <i class="fa-solid fa-envelope" /> farukz@gmail.com
        </a>
        <a href="tel:+5541991628179">
          <i class="fa-solid fa-phone" /> +55 41 99162-8179
        </a>
        <a href="https://linkedin.com/in/farukz" target="_blank" rel="noreferrer">
          <i class="fa-brands fa-linkedin" /> linkedin.com/in/farukz
        </a>
        <a href="https://github.com/farukzahra" target="_blank" rel="noreferrer">
          <i class="fa-brands fa-github" /> github.com/farukzahra
        </a>
        <a href="https://www.faruk.dev.br" target="_blank" rel="noreferrer">
          <i class="fa-solid fa-globe" /> www.faruk.dev.br
        </a>
        <router-link to="/projects">
          <i class="fa-solid fa-diagram-project" /> My Projects
        </router-link>
      </div>
    </header>

    <section class="main-section resume-summary">
      <h2>
        <span class="section-icon"><i class="fa-solid fa-user" /></span> Summary
      </h2>
      <div class="section-body">
        <p>
          Senior Software Engineer with 20+ years of experience designing, building, and
          maintaining enterprise applications using Java, Spring Boot, REST APIs, Microservices
          and cloud-native architectures on Google Cloud Platform, AWS and Azure.
        </p>
        <p>
          Hands-on experience building end-to-end RAG systems in Python: document ingestion,
          chunking, embedding generation, vector search, and context orchestration for grounded,
          citation-backed LLM answers.
        </p>
        <p>
          Experienced across backend and full-stack development with React, React Native,
          Vue.js 3, TypeScript, Node.js, relational databases and distributed systems.
        </p>
        <p>
          Strong background in software architecture, API design, system integration,
          performance optimization and delivering scalable solutions throughout the entire SDLC.
        </p>
        <p>
          Experienced in AI-assisted development (GitHub Copilot, Claude Code, Cursor, Codex)
          and in designing LLM-powered features with retrieval and prompt design.
        </p>
      </div>
    </section>

    <aside class="sidebar resume-sidebar">
      <div class="profile-photo">
        <img src="/assets/profile.png" alt="Faruk Zahra" />
      </div>

      <div class="resume-actions">
        <a
          class="download-pdf"
          :href="pdfUrl"
          download="Faruk Zahra - CV - Resume.pdf"
          title="Download PDF"
          aria-label="Download PDF"
        >
          <i class="fa-solid fa-file-pdf" />
        </a>
        <button
          type="button"
          class="send-resume"
          title="Enviar Currículo"
          aria-label="Enviar Currículo"
          @click="sendOpen = true"
        >
          <i class="fa-solid fa-paper-plane" />
        </button>
      </div>

      <section class="sidebar-section sidebar-section--skills">
        <h2>
          <span class="section-icon"><i class="fa-solid fa-code" /></span> Core Skills
        </h2>
        <div class="skill-groups">
          <div v-for="group in skillGroups" :key="group.name" class="skill-group">
            <h3>{{ group.name }}</h3>
            <p>{{ group.items }}</p>
          </div>
        </div>
      </section>

      <section class="sidebar-section">
        <h2>
          <span class="section-icon"><i class="fa-solid fa-globe" /></span> Languages
        </h2>
        <ul class="plain-list">
          <li v-for="lang in languages" :key="lang">{{ lang }}</li>
        </ul>
      </section>

      <section class="sidebar-section">
        <h2>
          <span class="section-icon"><i class="fa-solid fa-award" /></span> Certifications
        </h2>
        <ul>
          <li v-for="cert in certifications" :key="cert">{{ cert }}</li>
        </ul>
      </section>
    </aside>

    <section class="main-section resume-experience">
      <h2>
        <span class="section-icon"><i class="fa-solid fa-briefcase" /></span> Experience
      </h2>
      <div class="timeline">
        <article class="timeline-item">
          <div class="timeline-marker" />
          <div class="timeline-content">
            <h3>
              Full Stack Engineer | BairesDev
              <span class="dates">(May 2021 – Jul 2026)</span>
            </h3>
            <p class="location">Remote</p>
            <ul>
              <li>
                Built and maintained a multi-tenant Orders microservice (Java 17, Spring Boot)
                for a retail e-commerce platform — order lifecycle, payments, fulfillment, and
                store operations.
              </li>
              <li>
                Designed contract-first REST APIs with OpenAPI 3, generating Spring interfaces
                and TypeScript clients for consuming services.
              </li>
              <li>
                Implemented event-driven integrations with Google Cloud Pub/Sub (order
                ingestion, payment updates, POS export results, supplier fulfillment, outbound
                email).
              </li>
              <li>
                Modeled multi-tenant PostgreSQL schemas and Liquibase migrations (orders,
                transactions, shipments, soft deletes).
              </li>
              <li>
                Delivered Elasticsearch-backed order search with indexing, search templates,
                filters, and aggregations.
              </li>
              <li>
                Designed and implemented an end-to-end RAG architecture in Python: document
                ingestion, chunking, embedding generation, vector search, and context assembly
                for LLM-grounded answers.
              </li>
              <li>
                Deployed and integrated services on Google Cloud Platform — GKE, Pub/Sub, Cloud SQL,
                Cloud Storage, IAM — with OpenFeign between microservices and OAuth2 via shared
                security base.
              </li>
              <li>
                Built frontend features across React, React Native, and Vue 3 — TypeScript,
                Redux, TanStack Query, Pinia, Vue Router, Axios, Vite, and Expo (Composition API
                with script setup on Vue).
              </li>
              <li>
                Wrote automated tests across the stack — JUnit 5, Mockito, and MockMvc on the
                backend; Vitest, React Testing Library, and Playwright on the frontend.
              </li>
              <li>
                Participated in Agile ceremonies, code reviews, and production support.
              </li>
            </ul>
          </div>
        </article>

        <article class="timeline-item">
          <div class="timeline-marker" />
          <div class="timeline-content">
            <h3>
              Solutions Architect | Lume Tecnologia
              <span class="dates">(Feb 2008 – Apr 2021)</span>
            </h3>
            <p class="location">Pinhais, PR – Brazil</p>
            <ul>
              <li>
                Led software architecture decisions for enterprise applications and translated
                customer requirements into technical solutions.
              </li>
              <li>
                Designed backend systems using Java and Spring Boot and modernized legacy Java EE
                applications.
              </li>
              <li>
                Delivered cloud-hosted solutions on AWS (EC2, S3, RDS, Lambda, IAM) and Azure
                (App Service, Blob Storage, Azure SQL, Functions, Entra ID).
              </li>
              <li>
                Mentored developers, reviewed code quality and delivered solutions using React,
                React Native, Vue.js, Flutter, PostgreSQL and Git.
              </li>
            </ul>
          </div>
        </article>

        <article class="timeline-item">
          <div class="timeline-marker" />
          <div class="timeline-content">
            <h3>
              Java Teacher | Faculdades ESEEI
              <span class="dates">(Feb 2011 – Dec 2011)</span>
            </h3>
            <p>Instructor for PC60 – Java/Web Programming and PC50 – Java Programming.</p>
          </div>
        </article>
      </div>
    </section>

    <section class="main-section resume-education">
      <h2>
        <span class="section-icon"><i class="fa-solid fa-graduation-cap" /></span> Education
      </h2>
      <div class="timeline">
        <article class="timeline-item">
          <div class="timeline-marker" />
          <div class="timeline-content">
            <h3>
              Master in Health Technology (PPGTS)
              <span class="dates">(2007 – 2009)</span>
            </h3>
            <p class="location">Pontifícia Universidade Católica do Paraná (PUCPR)</p>
            <p>Ontology, Ontology Learning, Java.</p>
          </div>
        </article>

        <article class="timeline-item">
          <div class="timeline-marker" />
          <div class="timeline-content">
            <h3>
              Bachelor of Information Systems
              <span class="dates">(2001 – 2004)</span>
            </h3>
            <p class="location">Pontifícia Universidade Católica do Paraná (PUCPR)</p>
          </div>
        </article>
      </div>
    </section>

    <section class="main-section resume-roles">
      <h2>
        <span class="section-icon"><i class="fa-solid fa-gear" /></span> Other Experience (Previous Roles)
      </h2>
      <div class="roles-grid">
        <article v-for="role in previousRoles" :key="role.company + role.dates">
          <h3>{{ role.title }}</h3>
          <p class="company">{{ role.company }}</p>
          <p class="dates">{{ role.dates }}</p>
        </article>
      </div>
    </section>

    <SendResumeDialog v-model="sendOpen" />
  </div>
</template>
