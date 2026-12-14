export type ExperienceCategory = 'industry' | 'research' | 'on-campus';

export type ExperienceLinkKind = 'paper' | 'poster' | 'preprint' | 'article' | 'slides' | 'code' | 'link';

export interface ExperienceLink {
  label: string;
  url: string;
  kind?: ExperienceLinkKind;
  venue?: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string;
  longDescription?: string;
  technologies: string[];
  logoPath?: string;
  priority: number;
  category: ExperienceCategory;
  links?: ExperienceLink[];
}

export type PublicationKind = 'paper' | 'poster' | 'preprint';

export interface PublicationLink {
  label: string;
  url: string;
}

export interface Publication {
  id: number;
  title: string;
  /** Short type label shown on the card, e.g. "Peer-reviewed paper". */
  label: string;
  description: string;
  kind: PublicationKind;
  venue?: string;
  /** ISO-style month: YYYY-MM */
  date?: string;
  links: PublicationLink[];
  priority?: number;
}

export interface Project {
  id: number;
  title: string;
  /** Featured headline shown in the project spotlight card (large badge text). */
  spotlightTag: string;
  /** Optional small label above the spotlight title (defaults to "FOCUS AREA"). */
  spotlightLabel?: string;
  /** Optional one-line description that sits under the spotlight title. */
  spotlightDescription?: string;
  /** Optional pill rendered on the right side of the spotlight card (e.g. "AI Systems"). */
  spotlightBadge?: string;
  description: string;
  icon: string;
  tags: string[];
  stars: number;
  github: string;
  demo: string | null;
  website: string | null;
  embedYouTubeDemo?: boolean;
  /** Featured projects get the full spotlight; the rest are listed in the archive. */
  featured?: boolean;
  priority: number;
}

export const experienceLongDescriptions: Record<number, string> = {
  1: `➤ Developed and deployed production-ready Django and React (TypeScript) features directly impacting the company’s web application. Integrated PostgreSQL, GraphQL, and AWS S3 to support scalable media operations.

➤ Designed and launched a new Media Shuttle API that automatically emails uploaded AWS S3 file links and paths to admin users, streamlining post-upload workflows.

➤ Built an email parser service that scans admin inboxes for missing S3 paths or upload notifications and returns file locations via automated replies, reducing manual search time by over 95% (from minutes to under a second).

➤ Implemented a new application module - Project Category Type - allowing admins to dynamically classify projects as Commercial, Movie, or TV. Enabled instant backend synchronization via GraphQL refetching, improving UI responsiveness by 80%.

➤ Redesigned the invoice management system and refactored backend queries to include detailed metadata; integrated frontend view/download features and corrected major UI alignment issues, increasing client usability and visual consistency.

➤ Collaborated in a fast-paced startup team, ensuring stable deployments and immediate visibility of all production updates on a live web platform.`,
  2: `➤ Conducting research on hand pose estimation for American Sign Language (ASL) using Computer Vision and Artificial Intelligence to improve gesture recognition accuracy and temporal modeling.  

➤ Implemented advanced sequence alignment algorithms, including Dynamic Time Warping (DTW) and Edit Distance, to quantify motion and structural similarity between temporal gesture trajectories.  

➤ Designed and evaluated multiple similarity metrics for self-supervised and few-shot learning frameworks, reducing feature drift and improving recognition robustness.  

➤ Developed preprocessing pipelines for spatiotemporal data normalization and hand joint extraction using OpenCV, MediaPipe, and deep learning-based keypoint detectors.  

➤ Contributed to model experimentation with Convolutional Neural Networks (CNNs) and Graph Neural Networks (GCNs) for temporal sequence classification and representation learning.  

➤ Analyzed performance trade-offs across architectures using PyTorch and TensorFlow, emphasizing generalization across signers and environmental conditions.  

➤ Authored documentation and reproducible Jupyter notebooks supporting ongoing research in human-centered AI and multimodal gesture understanding.  

➤ The broader objective of this project is to advance accessible communication technologies by integrating self-supervised vision models with linguistic pattern recognition in ASL.`,

  3: `➤ Conducted research in Human Pose Estimation using advanced Computer Vision and Artificial Intelligence methodologies, focusing on deep learning architectures such as CNNs, GCNs, and Transformers.  

➤ Coauthored a peer-reviewed paper in MDPI - JETA (2026) titled “Human Pose Estimation in 2D and 3D: A Survey of Analytical Methods, Benchmarking Frameworks, and Engineering Applications,” presenting a rigorous analysis of state-of-the-art models, benchmark datasets, and neural architectures.  

➤ Collaborated on the development and evaluation of neural networks tailored for 2D and 3D pose estimation, improving spatial keypoint detection accuracy and inference efficiency.  

➤ Authored (sole author) “Assistive Technologies for Learning Disabilities: A Systematic Review of Trends and Impact,” presented at the ASEE Gulf-Southwest Conference 2025.  

➤ Contributed to dataset preprocessing, model training, and comparative analysis of pose estimation pipelines using frameworks like TensorFlow, PyTorch, and OpenCV.  

➤ Strengthened expertise in machine learning, data analysis, and experimental design while advancing accessible AI research within human-centered computing.`,
  
  4: `➤ Facilitated peer-led sessions for undergraduate courses in Data Structures, Algorithms, and Discrete 
Mathematics, reinforcing core programming, logic, and analytical concepts.  

➤ Designed interactive coding activities and algorithm visualization exercises to improve conceptual understanding and student engagement.  

➤ Tutored students individually and in groups, addressing knowledge gaps in recursion, graph theory, sorting, and complexity analysis through targeted practice.  

➤ Created problem sets, mock exams, and structured review materials that enhanced performance and boosted session attendance across multiple cohorts.`,

  5: `➤ Conducting research in event-based computer vision and neuromorphic data analysis under Prof. Diego Patiño, focusing on deep learning workflows built with Python, TensorFlow, PyTorch, and OpenCV.
  
➤ Collaborating with Ph.D. researchers to design a novel event data representation technique for machine learning pipelines, improving accuracy and efficiency across multiple event-vision benchmarks.  

➤ Developed and evaluated several event camera representations using the EVIMO dataset; contributed to preprocessing pipelines, representation analysis, and performance validation workflows.  

➤ Experimented with loss functions and optimization strategies on the DDD17 dataset using Convolutional Neural Networks (CNNs) and pretrained ResNet-50 models for steering angle prediction.  

➤ Implemented end-to-end steering angle estimation on the DDD20 dataset (Maqueda et al., 2018) using ResNet-18 and custom CNN architectures, achieving a Root Mean Square Error (RMSE) of 32.8°.  

➤ Created an open-source UI conversion tool that transforms AEDAT4 files into event-frame and RGB-frame sequences, allowing users to visualize frames individually and adjust FPS interactively.  

➤ The project’s goal is to detect visual precursors to structural failure by analyzing event-based motion cues, enabling early prevention of bridge and infrastructure collapse scenarios.  

➤ Authored the research proposal “Event Cameras: A Survey,” summarizing state-of-the-art datasets, representations, and deep learning approaches in neuromorphic vision.`,

  6: `➤ Successfully organized and managed an APSI event on campus, overseeing participation from 500+ attendees.

➤ Collaborated with a cross-functional team to coordinate logistics, scheduling, and on-site operations.

➤ Ensured smooth execution by addressing real-time challenges, enhancing communication, and optimizing team workflows.

➤ Developed skills in large-scale event planning, stakeholder coordination, and high-pressure problem-solving.`,

  7: `➤ Collaborated in a 4-member team to design and deliver MavPrep, a real-time exam preparation and collaboration platform, presented at the ACM Create Summit, supporting 100+ concurrent users across study sessions.

➤ Developed a high-performance frontend using Next.js, React, TypeScript, and Tailwind CSS, improving usability and reducing onboarding friction, resulting in 30% faster task completion during user testing.

➤ Implemented real-time voice and video communication using WebRTC, enabling multi-user study rooms with sub-300ms latency and stable peer-to-peer connections.

➤ Engineered real-time messaging and signaling systems using Socket.IO, supporting low-latency (<100ms) message delivery, presence tracking, and synchronized communication across users.

Designed and integrated a scalable serverless backend using AWS Amplify, Cognito, and DynamoDB, enabling secure authentication and persistent storage for 10K+ messages.

➤ Optimized end-to-end real-time communication pipelines across text, voice, and video, reducing synchronization delays by 40% and improving reliability under concurrent usage.`,

  8: `➤ Architected, built, and launched a core AI research agent, owning end-to-end delivery across orchestration, retrieval, extraction, reporting, persistence, and UI integration to create a scalable workflow from query intake to actionable output.

➤ Designed and productionized a multi-stage AI research pipeline spanning entity resolution, semantic retrieval, crawl/search discovery, structured extraction, and automated report generation, reducing manual research effort by 80%+ and cutting end-to-end latency by 50%.

➤ Engineered a hybrid ranking framework combining keyword search, semantic embeddings, historical signals, and multi-factor scoring, improving retrieval relevance by 30% and reducing irrelevant results by 35% across high-volume research workflows.

➤ Built a React-based workflow and analytics interface, delivering interactive dashboards, tree-based research exploration, and run-level insights across 1K+ records, improving time-to-insight by 35% and increasing user engagement by 2x.

➤ Implemented entity disambiguation, source verification, and LLM-based relevance scoring for attribution-sensitive research outputs, reducing false positives by 60%+ and improving extraction precision by 40% while strengthening trust and explainability.`,

  9: `➤ Led a team of 7 as Project Manager in ACM Create UTA, driving execution of Silo through sprint planning, task delegation, and cross-functional coordination.

➤ Defined project roadmap and milestones, ensuring timely delivery and improving team efficiency by 40% through structured agile workflows.

➤ Architected and built an end-to-end prompt evaluation pipeline enabling automated drift testing (baseline vs candidate), reducing deployment risk for LLM applications.

➤ Developed semantic similarity scoring using embeddings and text distance metrics, improving prompt evaluation accuracy by 35% and enabling objective quality gating.

➤ Implemented latency tracking and regression detection, preventing performance degradation and ensuring consistent response times across prompt versions.

➤ Built scalable backend services using FastAPI and PostgreSQL (Supabase) to manage prompt suites, versions, and 1K+ test executions with persistent evaluation metrics.

➤ Designed CI/CD integration endpoints for automated prompt testing workflows, enabling seamless integration with developer pipelines and Git-based version control.`,

  10: `➤ Built a multi-agent LLM workflow with Python, LangGraph, and Snowflake Cortex Search for an enterprise contract-analysis use case, covering document ingestion, semantic retrieval, tool design, routing, structured outputs, validation, and failure handling.

➤ Created ObsFlow, a Snowflake-backed observability and evaluation framework that captures agent traces, tool calls, latency, citation provenance, response-quality signals, and failures for debugging and root-cause analysis.

➤ Built an 80-question evaluation suite and reduced measured token consumption by approximately 70% (20K to 6K tokens per request).

➤ Contributed to an internal HR AI assistant using Snowflake Cortex Agents, Cortex Search, SQL, and dbt-backed organizational data; developed question routing, grounding, citation handling, and retrieval evaluation.

➤ Traced a citation-generation failure to an incompatible Snowflake function implementation, corrected the execution path to restore source attribution, and presented results to engineers and business stakeholders through team reviews and demonstrations.`,

  11: `➤ Led 5 engineers building HackUTA's website and participant application platform from scratch with React, TypeScript, Vite, and Convex, built to support 1,000+ applications; owned task assignment, architecture decisions, pull-request review, and deployments.

➤ Implemented password and email-OTP authentication, role-based access control, server-side authorization restricting applicants to their own data, and audit logs for application-review decisions.

➤ Hardened the platform with Content Security Policy, rate limits for authentication and uploads, shared Zod validation, input sanitization, and secure resume uploads (origin allowlists, PDF validation, single-use upload tokens).

➤ Built asynchronous email queues with delivery-status tracking and service health endpoints, and managed domains, organizational email accounts, and SMTP configuration.

➤ Established GitHub Actions CI/CD with Vitest, Playwright end-to-end tests, and 90% coverage gates.`,

  12: `➤ Incoming Director of ACM Create (starting January 2027), stepping up after leading the Silo team as Project Manager.

➤ Will oversee ACM Create's student project teams, supporting project managers through planning, execution, and delivery.`
}

export const experiences: Experience[] = [
  { id: 1, title: "Software Engineer Intern", company: "Hotspring", location: "Barrington, NH", startDate: "2024-08", endDate: "2024-12", description: "Developed full-stack Django and React features, automated S3 workflows, improved UI responsiveness, optimized backend queries, and enhanced live production performance.", technologies: ["React", "TypeScript", "Django", "GraphQL", "PostgreSQL", "AWS S3", "Celery"], logoPath: "/logo/hotspring_logo.jpg", priority: 5, longDescription: experienceLongDescriptions[1], category: "industry" },
  {
    id: 2,
    title: "Research Assistant - Hand Pose Estimation and Self-Supervised Learning for ASL Recognition",
    company: "The University of Texas at Arlington",
    location: "Arlington, TX",
    startDate: "2024-08",
    endDate: "2025-08",
    description: "Researched ASL hand pose estimation using AI, implementing DTW and CNN-GCN models to enhance gesture recognition, robustness, and accessibility.",
    technologies: ["Python", "OpenCV", "MediaPipe", "PyTorch", "TensorFlow"],
    logoPath: "/logo/university_of_texas_at_arlington_logo.jpg",
    priority: 3,
    longDescription: experienceLongDescriptions[2],
    category: "research",
    links: [],
  },
  {
    id: 3,
    title: "Research Assistant - Human Pose Estimation and AI Systems",
    company: "The University of Texas at Arlington",
    location: "Arlington, TX",
    startDate: "2024-10",
    endDate: "2025-10",
    description: "Researched deep learning-based human pose estimation using CNNs, GCNs, and Transformers; coauthored a peer-reviewed survey in MDPI JETA and authored an ASEE-GSW paper on assistive technologies for students with learning disabilities.",
    technologies: ["Python", "PyTorch", "TensorFlow", "OpenCV"],
    logoPath: "/logo/university_of_texas_at_arlington_logo.jpg",
    priority: 3,
    longDescription: experienceLongDescriptions[3],
    category: "research",
    links: [
      { label: "Assistive Technologies for Learning Disabilities: A Systematic Review of Trends and Impact", url: "https://peer.asee.org/assistive-technologies-for-learning-disabilities-a-systematic-review-of-trends-and-impact", kind: "poster", venue: "ASEE-GSW Conference 2025" },
      { label: "Human Pose Estimation research paper", url: "https://www.mdpi.com/2813-4648/4/3/28", kind: "paper", venue: "MDPI - JETA"}
    ],
  },
  { id: 4, title: "Supplemental Instruction Leader", company: "Academic Success Center (UTA)", location: "Arlington, TX", startDate: "2025-01", endDate: "2025-12", description: "Led peer instruction for Data Structures, Algorithms, and Discrete Math; created interactive activities, tutoring sessions, and review materials to boost comprehension.", technologies: ["Data Structures", "Algorithms", "Discrete Mathematics"], logoPath: "/logo/university_of_texas_at_arlington_logo.jpg", priority: 2, longDescription: experienceLongDescriptions[4], category: "on-campus" },
  {
    id: 5,
    title: "Undergraduate Research Assistant",
    company: "Primal Lab (UTA)",
    location: "Arlington, TX",
    startDate: "2025-05",
    endDate: null,
    description: "Researching event-based computer vision with CNNs and ResNet models, developing improved event data representations with the goal of detecting visual precursors to structural failure.",
    technologies: ["Python", "PyTorch", "Event Vision", "ResNet", "CNNs"],
    logoPath: "/logo/university_of_texas_at_arlington_logo.jpg",
    priority: 4,
    longDescription: experienceLongDescriptions[5],
    category: "research",
    links: [
      { label: "Heat-Diffusion Modeling of Event Streams Enables Accurate Frequency Estimation of Periodic Motion", url: "https://uta.engineering/innovationday/posters/2026/poster-53.pdf", kind: "poster", venue: "UTA Innovation Day 2026" },
      { label: "AEDAT Stream Viewer (repo)", url: "https://github.com/aroudrasthakur/AEDAT_video_tool", kind: "code" }
    ],
  },
  { id: 6, title: "APSI Student Assistant", company: "Honor's College (UTA)", location: "Arlington, TX", startDate: "2025-06", endDate: "2025-06", description: "Organized and managed a large-scale APSI campus event with 500+ attendees, coordinating logistics, teams, and operations to ensure seamless execution.", technologies: ["Communication"], logoPath: "/logo/university_of_texas_at_arlington_logo.jpg", priority: 1, longDescription: experienceLongDescriptions[6], category: "on-campus" },
  { id: 7, title: "ACM Create Member", company: "ACM (UTA)", location: "Arlington, TX", startDate: "2025-09", endDate: "2025-12", description: "Built MavPrep in a 4-person team, a real-time exam prep and collaboration platform with chat, voice, and video study rooms, presented at the ACM Create Summit.", technologies: ["Next.js", "React", "TypeScript", "WebRTC", "Socket.IO", "AWS Amplify"], logoPath: "/logo/acmuta_logo.jpg", priority: 3, longDescription: experienceLongDescriptions[7], category: "on-campus" },
  { id: 8, title: "AI Engineer Intern", company: "Ozcorp Scientific LLC", location: "Guaynabo, PR", startDate: "2025-12", endDate: "2026-05", description: "Built and deployed an end-to-end AI Research Agent that automates entity resolution, retrieval, extraction, ranking, and reporting, reducing manual effort by 80%+, improving relevance by 30%, and cutting latency by 50% while enhancing accuracy and explainability.", technologies: ["Python", "FastAPI", "React", "REST APIs", "Embeddings", "Semantic Search"], logoPath: "/logo/ozcorp_scientific_logo.jpg", priority: 6, longDescription: experienceLongDescriptions[8], category: "industry" },
  { id: 9, title: "ACM Create Project Manager", company: "ACM Create Committee (UTA)", location: "Arlington, TX", startDate: "2026-01", endDate: "2026-12", description: "Led a 7-person team building Silo — an LLM prompt evaluation platform — through agile sprints, improving team efficiency by 40% and delivering CI/CD-integrated drift detection.", technologies: ["FastAPI", "PostgreSQL", "Next.js", "Python", "Agile"], logoPath: "/logo/acmuta_logo.jpg", priority: 4, longDescription: experienceLongDescriptions[9], category: "on-campus" },
  { id: 10, title: "Artificial Intelligence Intern", company: "HF Sinclair", location: "Dallas, TX", startDate: "2026-06", endDate: "2026-08", description: "Built multi-agent LLM workflows with LangGraph and Snowflake Cortex, plus ObsFlow, an observability framework for agent traces and citation provenance; built an 80-question evaluation suite and reduced token consumption by approximately 70%.", technologies: ["Python", "LangGraph", "LangChain", "Snowflake Cortex", "SQL", "dbt"], logoPath: "/logo/sinclair_logo.jpg", priority: 5, longDescription: experienceLongDescriptions[10], category: "industry" },
  { id: 11, title: "Director of Technology", company: "HackUTA", location: "Arlington, TX", startDate: "2026-07", endDate: "2026-11", description: "Led 5 engineers building HackUTA's application and event platform (React, TypeScript, Convex) with secure authentication, RBAC, audit logs, and CI/CD.", technologies: ["React", "TypeScript", "Convex", "Vite", "GitHub Actions"], logoPath: "/logo/hackuta_logo.webp", priority: 5, longDescription: experienceLongDescriptions[11], category: "on-campus",
    links: [
      { label: "HackUTA 2026 website", url: "https://hackuta.com", kind: "link", venue: "hackuta.com" },
    ],
  },
  { id: 12, title: "Director of ACM Create", company: "ACM Create Committee (UTA)", location: "Arlington, TX", startDate: "2027-01", endDate: null, description: "Incoming Director of ACM Create, overseeing the committee's student project teams after a season as Project Manager shipping Silo.", technologies: ["Leadership", "Agile", "Project Management"], logoPath: "/logo/acmuta_logo.jpg", priority: 5, longDescription: experienceLongDescriptions[12], category: "on-campus" },
];

export const projects: Project[] = [
  { id: 1, title: "UTA Lost & Found", spotlightTag: "Campus Android Platform", spotlightLabel: "CAMPUS TOOL", spotlightDescription: "Mobile-first system for reporting, matching, and managing lost items across the UTA community.", spotlightBadge: "Android App", description: "Comprehensive Android app for the UTA campus community with authentication, item reporting, smart search, auto-matching, push notifications, and admin dashboard. Built with Material 3 design.", icon: "📱", tags: ["Kotlin", "Jetpack Compose", "Firebase", "Android"], stars: 0, github: "https://github.com/aroudrasthakur/lostandfound", demo: "https://youtu.be/arhO11kpSTY", website: null, priority: 9 },
  { id: 2, title: "MavPrep", spotlightTag: "Real-Time Study Platform", spotlightLabel: "COLLABORATION SYSTEM", spotlightDescription: "UTA-focused study platform combining course channels, live communication, and exam prep tools.", spotlightBadge: "Realtime Systems", description: "All in one UTA focused study platform with real time chat, voice and video calls, secure login, course based channels, and smart exam prep tools designed to help Mavericks collaborate and succeed academically.", icon: "📚", tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AWS", "WebRTC", "Socket.IO"], stars: 0, github: "https://github.com/aroudrasthakur/Cloud_Migration", demo: "https://main.d3hckg0mxkbe7d.amplifyapp.com/", website: null, priority: 11 },
  { id: 3, title: "LangPal", spotlightTag: "Language Exchange Platform", spotlightLabel: "MOBILE PRODUCT", spotlightDescription: "Partner discovery and real-time chat experience designed to help users practice languages safely.", spotlightBadge: "Social App", description: "Language learning partner app connecting users with language exchange partners worldwide. Features real-time chat, partner discovery, safety features, and dark mode support.", icon: "🌍", tags: ["React Native", "TypeScript", "Expo", "AsyncStorage"], stars: 0, github: "https://github.com/aroudrasthakur/LangPal-Prototype", demo: null, website: null, priority: 10 },
  { id: 4, title: "TicketFinder", spotlightTag: "Ticket Discovery Engine", spotlightLabel: "FIRST FULL-STACK BUILD", spotlightDescription: "Event discovery tool that combines ticketing, location, and search APIs into one user-friendly interface.", spotlightBadge: "API Platform", description: "Ticketing engine that helps users find concerts and games using GoogleAPI, TicketMaster API, and IpInfo API with an intuitive interface.", icon: "🎫", tags: ["TypeScript", "Python", "React", "Django"], stars: 0, github: "https://github.com/aroudrasthakur/TicketFinder", demo: null, website: null, priority: 9 },
  { id: 5, title: "Store Management System", spotlightTag: "Inventory Management System", spotlightLabel: "BACKEND SYSTEM", spotlightDescription: "Database-backed platform for managing stores, vendors, stock records, and inventory operations.", spotlightBadge: "PHP + MySQL", description: "PHP + MySQL based web application for managing stores, vendors, and inventory. Features CRUD operations, stock tracking, and vendor management.", icon: "🏪", tags: ["PHP", "MySQL", "Apache", "CSS"], stars: 0, github: "https://github.com/aroudrasthakur/StoreManagementAndWebInterface", demo: null, website: null, priority: 8 },
  { id: 6, title: "ASL Similarity Measures", spotlightTag: "Gesture Recognition Research", spotlightLabel: "RESEARCH AREA", spotlightDescription: "Gesture analysis research using Dynamic Time Warping and sequence similarity for ASL motion patterns.", spotlightBadge: "Computer Vision", description: "Research project implementing Dynamic Time Warping (DTW) and similarity measures for American Sign Language recognition and gesture analysis.", icon: "🤖", tags: ["Python", "DTW", "Machine Learning", "Computer Vision"], stars: 0, github: "https://github.com/aroudrasthakur/Similarity-Measures", demo: null, website: null, priority: 7 },
  { id: 7, title: "Embedded Systems Projects", spotlightTag: "Embedded IoT Systems", spotlightLabel: "HARDWARE SYSTEMS", spotlightDescription: "C-based Raspberry Pi projects connecting sensors, alarms, distance measurement, and embedded logic.", spotlightBadge: "Embedded IoT", description: "Collection of C-based projects including HealthMart Pharmacy system, Virtual Chatbot, Alarm System, Sonar Range Finder, and Temperature Sensor on Raspberry Pi 4.", icon: "💻", tags: ["C", "Raspberry Pi", "Embedded Systems", "IoT"], stars: 0, github: "https://github.com/aroudrasthakur/Projects", demo: null, website: null, priority: 6 },
  { id: 8, title: "Personal Portfolio Website", spotlightTag: "Interactive Portfolio Design", spotlightLabel: "DESIGN SYSTEM", spotlightDescription: "Personal portfolio experience built to present projects, research, and technical identity with polished UI.", spotlightBadge: "Frontend Craft", description: "Modern, interactive portfolio built with Astro, React, GSAP, and Three.js, showcasing experience, projects, research, and skills with scroll animations and an interactive 3D hero.", icon: "🎨", tags: ["Astro", "React", "Tailwind CSS", "GSAP", "Three.js"], stars: 0, github: "https://github.com/aroudrasthakur/personal_website", demo: null, website: null, priority: 5 },
  { id: 9, title: "Horizon", spotlightTag: "Disaster Response Platform", spotlightLabel: "IMPACT PRODUCT", spotlightDescription: "Mobile emergency support platform combining disaster tracking, service discovery, and user profiles.", spotlightBadge: "Civic Tech", description: "Horizon is a comprehensive mobile application designed to provide critical support during natural disasters and emergencies. By combining real-time disaster tracking, emergency service location, and user profile management, Horizon empowers both individuals seeking assistance and emergency service providers.", icon: "🚨", tags: ["JavaScript", "TypeScript", "MongoDB", "Streamlit", "React-Native", "HTML", "CSS", "API"], stars: 0, github: "https://github.com/V-prajit/HackUTA6", demo: null, website: null, priority: 8 },
  { id: 10, title: "Slang Detection LLM", spotlightTag: "Slang-Aware NLP Model", spotlightLabel: "MODEL AREA", spotlightDescription: "NLP model focused on interpreting slang-heavy social text for more context-aware language understanding.", spotlightBadge: "NLP Model", description: "A language model fine-tuned to detect and interpret slang terms in social media text, enhancing sentiment analysis accuracy.", icon: "🗣️", tags: ["Python", "TensorFlow", "NLP", "Machine Learning"], stars: 0, github: "https://github.com/aroudrasthakur/SlangDetectionLLM", demo: null, website: null, priority: 7 },
  { id: 11, title: "Steering Wheel Angle Prediction", spotlightTag: "Event-Camera Steering Prediction", spotlightLabel: "VISION MODEL", spotlightDescription: "ResNet-18 trained on DDD20 event-camera data to predict steering angles (32.8° RMSE).", spotlightBadge: "Event Vision", description: "Trained ResNet-18 on DDD20 event-camera data for steering angle prediction (32.8° RMSE).", icon: "🚗", tags: ["Python", "PyTorch", "ResNet-18", "Event Vision"], stars: 0, github: "", demo: "https://youtu.be/5VmE4qFt2L8", website: null, priority: 10 },
  { id: 12, title: "Bod-Fix", spotlightTag: "Pose-Based Fitness Coaching", spotlightLabel: "APPLIED AI", spotlightDescription: "Pose-estimation fitness tool that analyzes movement and helps users improve exercise form.", spotlightBadge: "Human Pose", description: "A fitness application that provides the user with a form correction tool to allow the users to perform exercises with the correct form using pose estimation techniques.", icon: "🏋️‍♂️", tags: ["Python", "OpenCV", "Mediapipe", "Flask"], stars: 0, github: "", demo: null, website: null, priority: 8 },
  { id: 13, title: "AEDAT Stream Viewer", spotlightTag: "Event Camera Visualization", spotlightLabel: "RESEARCH TOOL", spotlightDescription: "Low-latency visualization tool for synchronized event-camera streams and RGB frame playback.", spotlightBadge: "Event Vision", description: "Web app for side-by-side visualization of AEDAT4 event streams and RGB frames. Backend (FastAPI) parses AEDAT files, serves synchronized event windows and frames; frontend (vanilla JS + canvas) renders low-latency event visualization with playback and scrub controls.", icon: "📹", tags: ["Python", "FastAPI", "JavaScript", "AEDAT", "Visualization"], stars: 0, github: "https://github.com/aroudrasthakur/AEDAT_video_tool", demo: null, website: null, featured: true, priority: 11 },
  { id: 14, title: "Nixo", spotlightTag: "Real-Time Support Triage", spotlightLabel: "LLM WORKFLOW", spotlightDescription: "Slack triage system that classifies messages, retrieves context, and turns conversations into live tickets.", spotlightBadge: "AI Automation", description: "Built Nixo, a Slackbot and live Socket.IO dashboard for Forward-Deployed Engineers that classifies Slack messages with OpenAI and groups them into tickets using thread context, entity extraction, vector similarity, and LLM validation, cutting duplicate tickets by approximately 60%. Sequential message processing keeps ticket state consistent under concurrency.", icon: "🏢", tags: ["TypeScript", "Next.js", "OpenAI", "Supabase", "Socket.IO", "Vector Search"], stars: 0, github: "https://github.com/aroudrasthakur/nixo-slackbot", demo: "https://youtu.be/Pks6yqSAxU8", embedYouTubeDemo: true, website: null, featured: true, priority: 13 },
  { id: 15, title: "Cicada AML", spotlightTag: "Graph-Based Risk Analysis", spotlightLabel: "INVESTIGATION AI", spotlightDescription: "ML risk-analysis app that scores blockchain wallets, explains risky flows, and supports AML investigations.", spotlightBadge: "Risk Intelligence", description: "Built Cicada AML, an ML risk-analysis application for blockchain transactions that ingests transaction CSVs, builds wallet graphs, runs 185 heuristics and five ML risk lenses trained on the Elliptic Bitcoin dataset, and surfaces suspicious wallets, clusters, flow explanations, reports, and SAR exports in an investigator-style dashboard.", icon: "🕵️", tags: ["Python", "PyTorch Geometric", "XGBoost", "SHAP", "FastAPI", "React", "Graph Analytics"], stars: 0, github: "https://github.com/aroudrasthakur/Cicada-AML", demo: null, website: null, featured: true, priority: 14 },
  { id: 16, title: "Silo", spotlightTag: "AI Evaluation Pipelines", spotlightLabel: "FOCUS AREA", spotlightDescription: "Systems for testing, validating, and monitoring AI behavior before it reaches production.", spotlightBadge: "AI Systems", description: "Led a team of 7 building Silo, a production-ready prompt testing platform that detects prompt drift, compares baseline vs. candidate versions, runs staged evaluations over stored test cases, and gates deployments with CI-ready pass/fail signals, diagnostics, human review, and optimization telemetry.\n\nTry it out:\n`npm install silo-drift-cli`", icon: "🧪", tags: ["Python", "FastAPI", "Next.js", "Supabase", "Embeddings", "GitHub Actions", "LLM Evaluation"], stars: 5, github: "https://github.com/acmuta/Silo", demo: "https://youtu.be/UvGiuThrQqw", website: "https://silo-frontend.onrender.com/", embedYouTubeDemo: true, featured: true, priority: 15 },
  { id: 17, title: "AutoResume", spotlightTag: "AI Resume Generation", spotlightLabel: "AI PRODUCT", spotlightDescription: "Matches a career profile to job descriptions with vector search and renders tailored LaTeX resumes.", spotlightBadge: "Applied AI", description: "AI-powered resume generation platform that matches a structured career profile to job descriptions with pgvector semantic search, optimizes content with GPT-based models, and renders deterministic LaTeX PDFs. Includes AWS Cognito authentication, AES-256-GCM encryption of sensitive user data, and asynchronous Celery/Redis document workflows.", icon: "📄", tags: ["Next.js", "FastAPI", "pgvector", "Celery", "Redis", "AWS Cognito", "LaTeX"], stars: 0, github: "https://github.com/aroudrasthakur/auto_resume", demo: null, website: null, featured: true, priority: 12 },
  { id: 18, title: "HackUTA 2026 Platform", spotlightTag: "Hackathon Platform", spotlightLabel: "TEAM PROJECT", spotlightDescription: "Four connected apps for applications, check-in, and event operations at a 24-hour hackathon.", spotlightBadge: "Full-Stack Systems", description: "Led a 5-engineer team building the HackUTA 2026 hackathon platform: a public website, an applicant registration app with draft autosave and email-verified sign-in, an accepted-hacker portal, and an organizer admin app with application review, decision emails, check-in scanning, meals, and a shop, all sharing a Convex backend. Built with shared Zod validation, CSP and rate limiting, role-based access control, audit logs, and Vitest/Playwright testing with coverage gates in CI.", icon: "🎟️", tags: ["React", "TypeScript", "Vite", "Convex", "Tailwind CSS", "Playwright"], stars: 0, github: "https://github.com/aroudrasthakur/hackuta-2026-repository", demo: null, website: "https://register.hackuta.com", featured: true, priority: 13 },
  ];

export const publications: Publication[] = [
  {
    id: 1,
    title:
      'Human Pose Estimation in 2D and 3D: A Survey of Analytical Methods, Benchmarking Frameworks, and Engineering Applications',
    label: 'Peer-reviewed paper',
    description:
      'Coauthored survey analyzing state-of-the-art 2D/3D pose estimation models, benchmarking frameworks, and engineering applications for accessible AI systems.',
    kind: 'paper',
    venue: 'MDPI — Journal of Experimental and Theoretical Analyses (JETA)',
    date: '2026-08',
    links: [{ label: 'Read on MDPI', url: 'https://www.mdpi.com/2813-4648/4/3/28' }],
    priority: 10,
  },
  {
    id: 2,
    title: 'Assistive Technologies for Learning Disabilities: A Systematic Review of Trends and Impact',
    label: 'Conference paper · Poster',
    description:
      'Sole-author systematic review of assistive technologies for students with learning disabilities, presented as a poster at the ASEE Gulf-Southwest conference.',
    kind: 'poster',
    venue: 'ASEE-GSW Conference 2025',
    date: '2025-03',
    links: [
      {
        label: 'View on ASEE Peer',
        url: 'https://peer.asee.org/assistive-technologies-for-learning-disabilities-a-systematic-review-of-trends-and-impact',
      },
    ],
    priority: 9,
  },
  {
    id: 3,
    title: 'Heat-Diffusion Modeling of Event Streams Enables Accurate Frequency Estimation of Periodic Motion',
    label: 'Research poster',
    description:
      'Represents asynchronous event-camera data as heat kernels that diffuse over time, enabling accurate frequency estimation of periodic motion. Coauthored with Christopher Tran.',
    kind: 'poster',
    venue: 'UTA College of Engineering Innovation Day 2026',
    date: '2026-04',
    links: [
      {
        label: 'View poster (PDF)',
        url: 'https://uta.engineering/innovationday/posters/2026/poster-53.pdf',
      },
    ],
    priority: 8,
  },
];

export interface NewsUpdate {
  id: number;
  /** ISO-style date: YYYY-MM-DD. Used both as sort key and as the visible tab. */
  date: string;
  kicker?: string;
  headline: string;
  body?: string;
}

/** Shown in the newspaper masthead as the last-updated date. */
export const newsLastUpdated = "2026-12-14";

/** Newest first. Add new entries with the date you want shown on the headline. */
export const newsUpdates: NewsUpdate[] = [
  {
    id: 2,
    date: "2026-08-14",
    kicker: "Wrapped up!",
    headline: "HF Sinclair internship wrapped up!",
    body: "Built AI agents, traced their chaos, and somehow called it an internship.",
  },
  {
    id: 4,
    date: "2026-11-30",
    kicker: "HackUTA8",
    headline: "HackUTA 2026 is a wrap!",
    body: "The platform held up for 1,000+ applications, check-in, and meals. The tech team can finally sleep.",
  },
  {
    id: 6,
    date: "2026-12-14",
    kicker: "New Role",
    headline: "Named Director of ACM Create!",
    body: "Stepping up in January 2027 to oversee ACM Create's project teams. From running one team to backing all of them.",
  },
];

export function formatNewsDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1]} ${d}, ${y}`;
}

export function sortNewsByNewest(news: NewsUpdate[]): NewsUpdate[] {
  return [...news].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(dateStr: string | null): string {
  if (!dateStr) return 'Present';
  const [y, m] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(m) - 1]} ${y}`;
}

export function sortExperiencesByPriority(exps: Experience[]): Experience[] {
  return [...exps].sort((a, b) => {
    if ((b.priority || 0) !== (a.priority || 0)) return (b.priority || 0) - (a.priority || 0);
    return (b.endDate || '9999-99').localeCompare(a.endDate || '9999-99');
  });
}

function toSortableMonth(dateStr: string | null): number {
  if (!dateStr) return Number.MAX_SAFE_INTEGER;

  const [yearPart, monthPart = '1'] = dateStr.split('-');
  const year = Number.parseInt(yearPart, 10);
  const month = Number.parseInt(monthPart, 10);

  if (Number.isNaN(year) || Number.isNaN(month)) return 0;
  return year * 100 + month;
}

export function sortExperiencesByNewest(exps: Experience[]): Experience[] {
  return [...exps].sort((a, b) => {
    const endDiff = toSortableMonth(b.endDate) - toSortableMonth(a.endDate);
    if (endDiff !== 0) return endDiff;

    const startDiff = toSortableMonth(b.startDate) - toSortableMonth(a.startDate);
    if (startDiff !== 0) return startDiff;

    return (b.priority || 0) - (a.priority || 0);
  });
}

export function sortProjectsByPriority(projs: Project[]): Project[] {
  return [...projs].sort((a, b) => {
    if ((b.priority || 0) !== (a.priority || 0)) return (b.priority || 0) - (a.priority || 0);
    return b.stars - a.stars;
  });
}

export function sortPublicationsByNewest(pubs: Publication[]): Publication[] {
  return [...pubs].sort((a, b) => {
    const dateDiff = (b.date ?? '').localeCompare(a.date ?? '');
    if (dateDiff !== 0) return dateDiff;
    return (b.priority || 0) - (a.priority || 0);
  });
}
