
"use client";

import { useEffect } from "react";

type Language = "EN" | "PT" | "FR" | "ES";

const translations: Record<Exclude<Language, "EN">, Record<string, string>> = {
  PT: {
    "Home": "Início",
    "About": "Sobre",
    "Academic": "Acadêmico",
    "Research": "Pesquisa",
    "Experience": "Experiência",
    "Projects": "Projetos",
    "Skills": "Competências",
    "Contact": "Contato",
    "Services": "Serviços",
    "Testimonials": "Depoimentos",
    "Hello, I'm": "Olá, eu sou",
    "Software Developer building modern web applications with Next.js, React and Node.js.": "Desenvolvedor de software que cria aplicações web modernas com Next.js, React e Node.js.",
    "Computer Science graduate focused on building responsive web applications, reliable backend APIs and practical software solutions with modern web technologies.": "Graduado em Ciência da Computação, focado na criação de aplicações web responsivas, APIs backend confiáveis e soluções práticas com tecnologias web modernas.",
    "Explore academic profile": "Explorar perfil acadêmico",
    "Education": "Formação",
    "Focus": "Foco",
    "Software Development": "Desenvolvimento de Software",
    "Software Developer": "Desenvolvedor de Software",
    "MERN Stack Development": "Desenvolvimento MERN Stack",
    "Computer Science graduate focused on building modern web applications, responsive interfaces and practical full-stack solutions.": "Graduado em Ciência da Computação, focado na criação de aplicações web modernas, interfaces responsivas e soluções full-stack práticas.",
    "Full-Stack Development": "Desenvolvimento Full-Stack",
    "Web · Backend APIs": "Web · APIs Backend",
    "Building practical web solutions with modern technologies.": "Criando soluções web práticas com tecnologias modernas.",
    "Academic mind.": "Mente acadêmica.",
    "Engineering craft.": "Prática de engenharia.",
    "I am a Computer Science graduate focused on full-stack web development. I use modern technologies to build responsive user interfaces, REST APIs and database-driven applications.": "Sou graduado em Ciência da Computação e focado no desenvolvimento web full-stack. Utilizo tecnologias modernas para criar interfaces responsivas, APIs REST e aplicações orientadas a bancos de dados.",
    "My academic background and practical development experience have helped me build a strong foundation in software engineering, problem-solving and modern web technologies.": "Minha formação acadêmica e experiência prática em desenvolvimento ajudaram-me a construir uma base sólida em engenharia de software, resolução de problemas e tecnologias web modernas.",
    "Academic profile": "Perfil acadêmico",
    "A strong": "Uma base",
    "foundation.": "sólida.",
    "A summary of my Computer Science education, selected academic projects and relevant coursework.": "Um resumo da minha formação em Ciência da Computação, projetos acadêmicos selecionados e disciplinas relevantes.",
    "Academic Project": "Projeto acadêmico",
    "Academic project": "Projeto académico",
    "99% model accuracy": "99% de precisão do modelo",
    "Outcome": "Resultado",
    "Coursework": "Disciplinas",
    "Artificial Intelligence / Machine Learning": "Inteligência Artificial / Aprendizado de Máquina",
    "Web Engineering / Full-Stack Development": "Engenharia Web / Desenvolvimento Full-Stack",
    "Dental Disease Prediction System": "Sistema de Previsão de Doenças Dentárias",
    "An academic machine-learning project exploring dental disease prediction through a model-supported, user-facing application.": "Projeto acadêmico de aprendizado de máquina que explora a previsão de doenças dentárias por meio de uma aplicação interativa baseada em modelo.",
    "E-Commerce Web Application": "Aplicação Web de Comércio Eletrônico",
    "A full-stack academic application featuring user authentication, product management workflows and payment integration.": "Aplicação acadêmica full-stack com autenticação de usuários, gerenciamento de produtos e integração de pagamentos.",
    "Full-stack implementation": "Implementação full-stack",
    "Data Structures & Algorithms": "Estruturas de Dados e Algoritmos",
    "Algorithmic problem solving, data structures and computational thinking.": "Resolução algorítmica de problemas, estruturas de dados e pensamento computacional.",
    "Database Management": "Gerenciamento de Banco de Dados",
    "Database design, queries, data modelling and application integration.": "Projeto de bancos de dados, consultas, modelagem de dados e integração de aplicações.",
    "Software Engineering": "Engenharia de Software",
    "Software lifecycle, engineering practices and collaborative development.": "Ciclo de vida do software, práticas de engenharia e desenvolvimento colaborativo.",
    "Artificial Intelligence": "Inteligência Artificial",
    "Machine learning concepts, modelling and applied prediction workflows.": "Conceitos de aprendizado de máquina, modelagem e processos de previsão aplicada.",
    "B.Sc. in Computer Science & Engineering · CGPA 3.58 / 4.00": "Bacharelado em Ciência da Computação e Engenharia · CGPA 3,58 / 4,00",
    "Curiosity with a": "Curiosidade com uma",
    "technical direction.": "direção técnica.",
    "My research interests focus on the intersection of intelligent systems, modern web technologies and reliable software engineering practices.": "Meus interesses de pesquisa concentram-se na interseção entre sistemas inteligentes, tecnologias web modernas e práticas confiáveis de engenharia de software.",
    "Applied Machine Learning": "Aprendizado de Máquina Aplicado",
    "AI-assisted Software Engineering": "Engenharia de Software Assistida por IA",
    "Intelligent Web Applications": "Aplicações Web Inteligentes",
    "Software Quality & Testing": "Qualidade e Testes de Software",
    "Career & education": "Carreira e formação",
    "Professional experience.": "Experiência profissional.",
    "Academic foundation.": "Base acadêmica.",
    "MERN Stack Developer Intern": "Estagiário de Desenvolvimento MERN Stack",
    "Contributing to full-stack web application development with MongoDB, Express.js, React.js and Node.js. Working on responsive interfaces, API integration, testing and deployment workflows using modern development tools.": "Contribuindo para o desenvolvimento de aplicações web full-stack com MongoDB, Express.js, React.js e Node.js. Trabalhando em interfaces responsivas, integração de APIs, testes e processos de implantação.",
    "IT & Support": "TI e Suporte",
    "Delivered technical support and troubleshooting to help maintain reliable day-to-day technology operations.": "Prestou suporte técnico e solucionou problemas para manter operações tecnológicas confiáveis.",
    "B.Sc. in Computer Science & Engineering": "Bacharelado em Ciência da Computação e Engenharia",
    "Computer Science and Engineering · CGPA 3.58 / 4.00.": "Ciência da Computação e Engenharia · CGPA 3,58 / 4,00.",
    "Professional projects": "Projetos profissionais",
    "Selected": "Selecionados",
    "work.": "trabalhos.",
    "Insurance / Web Platform": "Seguros / Plataforma Web",
    "A responsive insurance web platform featuring reusable Next.js components, clear service information and user-focused navigation.": "Uma plataforma web responsiva de seguros com componentes reutilizáveis do Next.js, informações claras sobre serviços e navegação centrada no usuário.",
    "Full-Stack / Business Platform": "Full-Stack / Plataforma Empresarial",
    "A full-stack business platform organized as a monorepo, bringing together a customer-facing website, an admin dashboard and a backend API.": "Uma plataforma empresarial full-stack organizada como monorepo, reunindo um site para clientes, painel administrativo e API backend.",
    "Medical College Website": "Site de Faculdade de Medicina",
    "A medical college website project structured with separate frontend and backend applications to support a clear, maintainable web experience.": "Projeto de site de faculdade de medicina estruturado com aplicações frontend e backend separadas.",
    "Live Demo": "Demonstração",
    "Technical skills": "Competências técnicas",
    "The": "O",
    "toolkit.": "conjunto de ferramentas.",
    "Technologies and engineering practices I use to develop responsive, maintainable web applications and backend services.": "Tecnologias e práticas de engenharia que utilizo para desenvolver aplicações web responsivas e serviços backend de fácil manutenção.",
    "Frontend Development": "Desenvolvimento Front-end",
    "Backend Development": "Desenvolvimento Back-end",
    "Data & Cloud": "Dados e Nuvem",
    "Engineering & DevOps": "Engenharia e DevOps",
    "Practical stack · engineering fundamentals · production-ready workflows": "Stack prática · fundamentos de engenharia · processos prontos para produção",
    "What I Can Do": "O que posso fazer",
    "Development capabilities focused on practical requirements, maintainable code and user-friendly web experiences.": "Capacidades de desenvolvimento focadas em requisitos práticos, código de fácil manutenção e experiências web intuitivas.",
    "End-to-end web application development, connecting responsive interfaces, backend services and databases.": "Desenvolvimento completo de aplicações web, conectando interfaces responsivas, serviços backend e bancos de dados.",
    "Responsive, accessible user interfaces built with Next.js, React, TypeScript and Tailwind CSS.": "Interfaces responsivas e acessíveis criadas com Next.js, React, TypeScript e Tailwind CSS.",
    "Backend & APIs": "Backend e APIs",
    "REST API development, request validation, database integration and server-side application logic.": "Desenvolvimento de APIs REST, validação de solicitações, integração de bancos de dados e lógica do servidor.",
    "MongoDB Solutions": "Soluções MongoDB",
    "Document-based data modelling and database integration with MongoDB and Mongoose.": "Modelagem de dados baseada em documentos e integração com MongoDB e Mongoose.",
    "API Integration": "Integração de APIs",
    "Reliable integration between frontend applications, backend services and third-party APIs.": "Integração confiável entre aplicações frontend, serviços backend e APIs de terceiros.",
    "Machine Learning": "Aprendizado de Máquina",
    "Academic and project-based machine-learning solutions for data-driven prediction and experimentation.": "Soluções acadêmicas e práticas de aprendizado de máquina para previsões orientadas por dados e experimentação.",
    "Testimonial": "Depoimento",
    "What Customer Says": "O que dizem os clientes",
    "Feedback-style presentation designed to showcase professional trust and client experience.": "Apresentação de feedback para demonstrar confiança profissional e experiência do cliente.",
    "Businessman": "Empresário",
    "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.": "Existem muitas variações de passagens de Lorem Ipsum disponíveis, mas a maioria sofreu alterações de alguma forma.",
    "A thoughtful developer who communicates clearly and focuses on practical, user-friendly solutions.": "Um desenvolvedor atencioso que se comunica claramente e se concentra em soluções práticas e intuitivas.",
    "Let's build the": "Vamos construir a",
    "next thing.": "próxima solução.",
    "Open to Software Developer opportunities, full-stack web projects, academic collaboration and research conversations.": "Aberto a oportunidades como desenvolvedor de software, projetos web full-stack, colaboração acadêmica e conversas sobre pesquisa.",
    "Email me": "Envie um e-mail",
    "Your name": "Seu nome",
    "Enter your name": "Digite seu nome",
    "Email address": "Endereço de e-mail",
    "Subject": "Assunto",
    "What would you like to discuss?": "O que você gostaria de discutir?",
    "Message": "Mensagem",
    "Write your message here...": "Escreva sua mensagem aqui...",
    "Sending...": "Enviando...",
    "Send message": "Enviar mensagem",
    "Your message has been sent successfully. Thank you for reaching out!": "Sua mensagem foi enviada com sucesso. Obrigado pelo contato!",
    "Contact service is not configured yet. Please try again later.": "O serviço de contato ainda não está configurado. Tente novamente mais tarde.",
    "Unable to send your message right now.": "Não foi possível enviar sua mensagem agora.",
    "Unable to send your message right now. Please try again.": "Não foi possível enviar sua mensagem agora. Tente novamente.",
    "Software Engineering · Academic · Research": "Engenharia de Software · Acadêmico · Pesquisa",
    "Professional CV": "Currículo profissional",
    "Academic CV": "Currículo acadêmico",
    "Europass CV": "Currículo Europass",
    "Connect with me": "Conecte-se comigo",
    "Scan the QR code to add me as a friend.": "Escaneie o código QR para me adicionar como contato.",
    "Scan to connect": "Escaneie para conectar",
    "Open WeChat and scan this QR code.": "Abra o WeChat e escaneie este código QR.",
    "Close": "Fechar",
    "Go to homepage": "Ir para a página inicial",
    "Open navigation menu": "Abrir menu de navegação",
    "Close navigation menu": "Fechar menu de navegação",
    "PRESENT": "ATUAL"
  },

  FR: {
    "Home": "Accueil",
    "About": "À propos",
    "Academic": "Académique",
    "Research": "Recherche",
    "Experience": "Expérience",
    "Projects": "Projets",
    "Skills": "Compétences",
    "Contact": "Contact",
    "Services": "Services",
    "Testimonials": "Témoignages",
    "Hello, I'm": "Bonjour, je suis",
    "Software Developer building modern web applications with Next.js, React and Node.js.": "Développeur logiciel créant des applications web modernes avec Next.js, React et Node.js.",
    "Computer Science graduate focused on building responsive web applications, reliable backend APIs and practical software solutions with modern web technologies.": "Diplômé en informatique, spécialisé dans la création d'applications web adaptatives, d'API backend fiables et de solutions logicielles pratiques avec des technologies web modernes.",
    "Explore academic profile": "Découvrir le profil académique",
    "Education": "Formation",
    "Focus": "Domaine",
    "Software Development": "Développement logiciel",
    "Software Developer": "Développeur logiciel",
    "MERN Stack Development": "Développement MERN Stack",
    "Computer Science graduate focused on building modern web applications, responsive interfaces and practical full-stack solutions.": "Diplômé en informatique, spécialisé dans la création d'applications web modernes, d'interfaces adaptatives et de solutions full-stack pratiques.",
    "Full-Stack Development": "Développement Full-Stack",
    "Web · Backend APIs": "Web · API Backend",
    "Building practical web solutions with modern technologies.": "Création de solutions web pratiques avec des technologies modernes.",
    "Academic mind.": "Esprit académique.",
    "Engineering craft.": "Savoir-faire technique.",
    "I am a Computer Science graduate focused on full-stack web development. I use modern technologies to build responsive user interfaces, REST APIs and database-driven applications.": "Je suis diplômé en informatique et spécialisé dans le développement web full-stack. J'utilise des technologies modernes pour créer des interfaces adaptatives, des API REST et des applications pilotées par des bases de données.",
    "My academic background and practical development experience have helped me build a strong foundation in software engineering, problem-solving and modern web technologies.": "Ma formation académique et mon expérience pratique en développement m'ont permis d'acquérir de solides bases en ingénierie logicielle, en résolution de problèmes et en technologies web modernes.",
    "Academic profile": "Profil académique",
    "A strong": "Une base",
    "foundation.": "solide.",
    "A summary of my Computer Science education, selected academic projects and relevant coursework.": "Un résumé de ma formation en informatique, de projets académiques sélectionnés et de cours pertinents.",
    "Academic Project": "Projet académique",
    "Academic project": "Projet académique",
    "99% model accuracy": "Précision du modèle : 99 %",
    "Outcome": "Résultat",
    "Coursework": "Cours",
    "Artificial Intelligence / Machine Learning": "Intelligence artificielle / Apprentissage automatique",
    "Web Engineering / Full-Stack Development": "Ingénierie Web / Développement Full-Stack",
    "Dental Disease Prediction System": "Système de prédiction des maladies dentaires",
    "An academic machine-learning project exploring dental disease prediction through a model-supported, user-facing application.": "Projet académique d'apprentissage automatique consacré à la prédiction des maladies dentaires au moyen d'une application interactive basée sur un modèle.",
    "E-Commerce Web Application": "Application Web de commerce électronique",
    "A full-stack academic application featuring user authentication, product management workflows and payment integration.": "Application académique full-stack comprenant l'authentification des utilisateurs, la gestion des produits et l'intégration des paiements.",
    "Full-stack implementation": "Implémentation full-stack",
    "Data Structures & Algorithms": "Structures de données et algorithmes",
    "Algorithmic problem solving, data structures and computational thinking.": "Résolution algorithmique de problèmes, structures de données et pensée computationnelle.",
    "Database Management": "Gestion de bases de données",
    "Database design, queries, data modelling and application integration.": "Conception de bases de données, requêtes, modélisation des données et intégration d'applications.",
    "Software Engineering": "Ingénierie logicielle",
    "Software lifecycle, engineering practices and collaborative development.": "Cycle de vie logiciel, pratiques d'ingénierie et développement collaboratif.",
    "Artificial Intelligence": "Intelligence artificielle",
    "Machine learning concepts, modelling and applied prediction workflows.": "Concepts d'apprentissage automatique, modélisation et processus de prédiction appliquée.",
    "B.Sc. in Computer Science & Engineering · CGPA 3.58 / 4.00": "Licence en informatique et ingénierie · CGPA 3,58 / 4,00",
    "Curiosity with a": "La curiosité avec une",
    "technical direction.": "orientation technique.",
    "My research interests focus on the intersection of intelligent systems, modern web technologies and reliable software engineering practices.": "Mes intérêts de recherche portent sur l'intersection des systèmes intelligents, des technologies web modernes et des pratiques fiables d'ingénierie logicielle.",
    "Applied Machine Learning": "Apprentissage automatique appliqué",
    "AI-assisted Software Engineering": "Ingénierie logicielle assistée par IA",
    "Intelligent Web Applications": "Applications Web intelligentes",
    "Software Quality & Testing": "Qualité logicielle et tests",
    "Career & education": "Carrière et formation",
    "Professional experience.": "Expérience professionnelle.",
    "Academic foundation.": "Fondements académiques.",
    "MERN Stack Developer Intern": "Stagiaire développeur MERN Stack",
    "Contributing to full-stack web application development with MongoDB, Express.js, React.js and Node.js. Working on responsive interfaces, API integration, testing and deployment workflows using modern development tools.": "Contribution au développement d'applications web full-stack avec MongoDB, Express.js, React.js et Node.js. Travail sur les interfaces adaptatives, l'intégration d'API, les tests et les processus de déploiement.",
    "IT & Support": "Informatique et support",
    "Delivered technical support and troubleshooting to help maintain reliable day-to-day technology operations.": "Assistance technique et dépannage afin de maintenir la fiabilité des opérations informatiques quotidiennes.",
    "B.Sc. in Computer Science & Engineering": "Licence en informatique et ingénierie",
    "Computer Science and Engineering · CGPA 3.58 / 4.00.": "Informatique et ingénierie · CGPA 3,58 / 4,00.",
    "Professional projects": "Projets professionnels",
    "Selected": "Sélection de",
    "work.": "travaux.",
    "Insurance / Web Platform": "Assurance / Plateforme Web",
    "A responsive insurance web platform featuring reusable Next.js components, clear service information and user-focused navigation.": "Une plateforme web d'assurance adaptative avec des composants Next.js réutilisables, des informations claires sur les services et une navigation centrée sur l'utilisateur.",
    "Full-Stack / Business Platform": "Full-Stack / Plateforme métier",
    "A full-stack business platform organized as a monorepo, bringing together a customer-facing website, an admin dashboard and a backend API.": "Une plateforme métier full-stack organisée en monorepo, réunissant un site destiné aux clients, un tableau de bord d'administration et une API backend.",
    "Medical College Website": "Site d'école de médecine",
    "A medical college website project structured with separate frontend and backend applications to support a clear, maintainable web experience.": "Projet de site d'école de médecine structuré avec des applications frontend et backend distinctes.",
    "Live Demo": "Démo en direct",
    "Technical skills": "Compétences techniques",
    "The": "La",
    "toolkit.": "boîte à outils.",
    "Technologies and engineering practices I use to develop responsive, maintainable web applications and backend services.": "Technologies et pratiques d'ingénierie que j'utilise pour développer des applications web adaptatives et des services backend maintenables.",
    "Frontend Development": "Développement Front-end",
    "Backend Development": "Développement Back-end",
    "Data & Cloud": "Données et Cloud",
    "Engineering & DevOps": "Ingénierie et DevOps",
    "Practical stack · engineering fundamentals · production-ready workflows": "Stack pratique · fondamentaux de l'ingénierie · processus prêts pour la production",
    "What I Can Do": "Ce que je peux faire",
    "Development capabilities focused on practical requirements, maintainable code and user-friendly web experiences.": "Compétences en développement axées sur les besoins pratiques, un code maintenable et des expériences web conviviales.",
    "End-to-end web application development, connecting responsive interfaces, backend services and databases.": "Développement complet d'applications web reliant interfaces adaptatives, services backend et bases de données.",
    "Responsive, accessible user interfaces built with Next.js, React, TypeScript and Tailwind CSS.": "Interfaces utilisateur adaptatives et accessibles créées avec Next.js, React, TypeScript et Tailwind CSS.",
    "Backend & APIs": "Backend et API",
    "REST API development, request validation, database integration and server-side application logic.": "Développement d'API REST, validation des requêtes, intégration de bases de données et logique côté serveur.",
    "MongoDB Solutions": "Solutions MongoDB",
    "Document-based data modelling and database integration with MongoDB and Mongoose.": "Modélisation de données orientée documents et intégration avec MongoDB et Mongoose.",
    "API Integration": "Intégration d'API",
    "Reliable integration between frontend applications, backend services and third-party APIs.": "Intégration fiable entre applications frontend, services backend et API tierces.",
    "Machine Learning": "Apprentissage automatique",
    "Academic and project-based machine-learning solutions for data-driven prediction and experimentation.": "Solutions académiques et pratiques d'apprentissage automatique pour la prédiction fondée sur les données et l'expérimentation.",
    "Testimonial": "Témoignage",
    "What Customer Says": "Ce que disent les clients",
    "Feedback-style presentation designed to showcase professional trust and client experience.": "Présentation de retours destinée à illustrer la confiance professionnelle et l'expérience client.",
    "Businessman": "Homme d'affaires",
    "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.": "Il existe de nombreuses variantes de passages de Lorem Ipsum, mais la plupart ont subi des modifications.",
    "A thoughtful developer who communicates clearly and focuses on practical, user-friendly solutions.": "Un développeur réfléchi qui communique clairement et privilégie des solutions pratiques et conviviales.",
    "Let's build the": "Construisons la",
    "next thing.": "prochaine solution.",
    "Open to Software Developer opportunities, full-stack web projects, academic collaboration and research conversations.": "Ouvert aux opportunités de développeur logiciel, aux projets web full-stack, aux collaborations académiques et aux échanges sur la recherche.",
    "Email me": "M'envoyer un e-mail",
    "Your name": "Votre nom",
    "Enter your name": "Saisissez votre nom",
    "Email address": "Adresse e-mail",
    "Subject": "Sujet",
    "What would you like to discuss?": "De quoi souhaitez-vous discuter ?",
    "Message": "Message",
    "Write your message here...": "Écrivez votre message ici...",
    "Sending...": "Envoi en cours…",
    "Send message": "Envoyer le message",
    "Your message has been sent successfully. Thank you for reaching out!": "Votre message a été envoyé avec succès. Merci de m'avoir contacté !",
    "Contact service is not configured yet. Please try again later.": "Le service de contact n'est pas encore configuré. Veuillez réessayer plus tard.",
    "Unable to send your message right now.": "Impossible d'envoyer votre message pour le moment.",
    "Unable to send your message right now. Please try again.": "Impossible d'envoyer votre message pour le moment. Veuillez réessayer.",
    "Software Engineering · Academic · Research": "Ingénierie logicielle · Académique · Recherche",
    "Professional CV": "CV professionnel",
    "Academic CV": "CV académique",
    "Europass CV": "CV Europass",
    "Connect with me": "Contactez-moi",
    "Scan the QR code to add me as a friend.": "Scannez le code QR pour m'ajouter comme contact.",
    "Scan to connect": "Scanner pour se connecter",
    "Open WeChat and scan this QR code.": "Ouvrez WeChat et scannez ce code QR.",
    "Close": "Fermer",
    "Go to homepage": "Aller à la page d'accueil",
    "Open navigation menu": "Ouvrir le menu de navigation",
    "Close navigation menu": "Fermer le menu de navigation",
    "PRESENT": "EN COURS"
  },

  ES: {
    "Home": "Inicio",
    "About": "Sobre mí",
    "Academic": "Académico",
    "Research": "Investigación",
    "Experience": "Experiencia",
    "Projects": "Proyectos",
    "Skills": "Habilidades",
    "Contact": "Contacto",
    "Services": "Servicios",
    "Testimonials": "Testimonios",
    "Hello, I'm": "Hola, soy",
    "Software Developer building modern web applications with Next.js, React and Node.js.": "Desarrollador de software que crea aplicaciones web modernas con Next.js, React y Node.js.",
    "Computer Science graduate focused on building responsive web applications, reliable backend APIs and practical software solutions with modern web technologies.": "Graduado en Ciencias de la Computación, especializado en crear aplicaciones web adaptables, API backend fiables y soluciones prácticas con tecnologías web modernas.",
    "Explore academic profile": "Explorar perfil académico",
    "Education": "Formación académica",
    "Focus": "Enfoque",
    "Software Development": "Desarrollo de software",
    "Software Developer": "Desarrollador de software",
    "MERN Stack Development": "Desarrollo MERN Stack",
    "Computer Science graduate focused on building modern web applications, responsive interfaces and practical full-stack solutions.": "Graduado en Ciencias de la Computación, especializado en crear aplicaciones web modernas, interfaces adaptables y soluciones full-stack prácticas.",
    "Full-Stack Development": "Desarrollo Full-Stack",
    "Web · Backend APIs": "Web · API Backend",
    "Building practical web solutions with modern technologies.": "Creando soluciones web prácticas con tecnologías modernas.",
    "Academic mind.": "Mentalidad académica.",
    "Engineering craft.": "Práctica de ingeniería.",
    "I am a Computer Science graduate focused on full-stack web development. I use modern technologies to build responsive user interfaces, REST APIs and database-driven applications.": "Soy graduado en Ciencias de la Computación y me especializo en desarrollo web full-stack. Utilizo tecnologías modernas para crear interfaces adaptables, API REST y aplicaciones basadas en bases de datos.",
    "My academic background and practical development experience have helped me build a strong foundation in software engineering, problem-solving and modern web technologies.": "Mi formación académica y experiencia práctica en desarrollo me han permitido construir una sólida base en ingeniería de software, resolución de problemas y tecnologías web modernas.",
    "Academic profile": "Perfil académico",
    "A strong": "Una base",
    "foundation.": "sólida.",
    "A summary of my Computer Science education, selected academic projects and relevant coursework.": "Resumen de mi formación en Ciencias de la Computación, proyectos académicos seleccionados y asignaturas relevantes.",
    "Academic Project": "Proyecto académico",
    "Academic project": "Proyecto académico",
    "99% model accuracy": "99% de precisión del modelo",
    "Outcome": "Resultado",
    "Coursework": "Asignaturas",
    "Artificial Intelligence / Machine Learning": "Inteligencia Artificial / Aprendizaje Automático",
    "Web Engineering / Full-Stack Development": "Ingeniería Web / Desarrollo Full-Stack",
    "Dental Disease Prediction System": "Sistema de predicción de enfermedades dentales",
    "An academic machine-learning project exploring dental disease prediction through a model-supported, user-facing application.": "Proyecto académico de aprendizaje automático que explora la predicción de enfermedades dentales mediante una aplicación interactiva basada en un modelo.",
    "E-Commerce Web Application": "Aplicación web de comercio electrónico",
    "A full-stack academic application featuring user authentication, product management workflows and payment integration.": "Aplicación académica full-stack con autenticación de usuarios, gestión de productos e integración de pagos.",
    "Full-stack implementation": "Implementación full-stack",
    "Data Structures & Algorithms": "Estructuras de datos y algoritmos",
    "Algorithmic problem solving, data structures and computational thinking.": "Resolución algorítmica de problemas, estructuras de datos y pensamiento computacional.",
    "Database Management": "Gestión de bases de datos",
    "Database design, queries, data modelling and application integration.": "Diseño de bases de datos, consultas, modelado de datos e integración de aplicaciones.",
    "Software Engineering": "Ingeniería de software",
    "Software lifecycle, engineering practices and collaborative development.": "Ciclo de vida del software, prácticas de ingeniería y desarrollo colaborativo.",
    "Artificial Intelligence": "Inteligencia artificial",
    "Machine learning concepts, modelling and applied prediction workflows.": "Conceptos de aprendizaje automático, modelado y procesos de predicción aplicada.",
    "B.Sc. in Computer Science & Engineering · CGPA 3.58 / 4.00": "Licenciatura en Ciencias de la Computación e Ingeniería · CGPA 3,58 / 4,00",
    "Curiosity with a": "Curiosidad con una",
    "technical direction.": "dirección técnica.",
    "My research interests focus on the intersection of intelligent systems, modern web technologies and reliable software engineering practices.": "Mis intereses de investigación se centran en la intersección de los sistemas inteligentes, las tecnologías web modernas y las prácticas fiables de ingeniería de software.",
    "Applied Machine Learning": "Aprendizaje automático aplicado",
    "AI-assisted Software Engineering": "Ingeniería de software asistida por IA",
    "Intelligent Web Applications": "Aplicaciones web inteligentes",
    "Software Quality & Testing": "Calidad y pruebas de software",
    "Career & education": "Carrera y formación",
    "Professional experience.": "Experiencia profesional.",
    "Academic foundation.": "Base académica.",
    "MERN Stack Developer Intern": "Becario de desarrollo MERN Stack",
    "Contributing to full-stack web application development with MongoDB, Express.js, React.js and Node.js. Working on responsive interfaces, API integration, testing and deployment workflows using modern development tools.": "Contribuyendo al desarrollo de aplicaciones web full-stack con MongoDB, Express.js, React.js y Node.js. Trabajando en interfaces adaptables, integración de API, pruebas y procesos de despliegue.",
    "IT & Support": "TI y soporte",
    "Delivered technical support and troubleshooting to help maintain reliable day-to-day technology operations.": "Prestó soporte técnico y resolvió problemas para mantener operaciones tecnológicas fiables.",
    "B.Sc. in Computer Science & Engineering": "Licenciatura en Ciencias de la Computación e Ingeniería",
    "Computer Science and Engineering · CGPA 3.58 / 4.00.": "Ciencias de la Computación e Ingeniería · CGPA 3,58 / 4,00.",
    "Professional projects": "Proyectos profesionales",
    "Selected": "Trabajos",
    "work.": "seleccionados.",
    "Insurance / Web Platform": "Seguros / Plataforma web",
    "A responsive insurance web platform featuring reusable Next.js components, clear service information and user-focused navigation.": "Plataforma web de seguros adaptable con componentes reutilizables de Next.js, información clara de servicios y navegación centrada en el usuario.",
    "Full-Stack / Business Platform": "Full-Stack / Plataforma empresarial",
    "A full-stack business platform organized as a monorepo, bringing together a customer-facing website, an admin dashboard and a backend API.": "Plataforma empresarial full-stack organizada como monorepo que reúne un sitio web para clientes, un panel de administración y una API backend.",
    "Medical College Website": "Sitio web de facultad de medicina",
    "A medical college website project structured with separate frontend and backend applications to support a clear, maintainable web experience.": "Proyecto de sitio web de una facultad de medicina estructurado con aplicaciones frontend y backend independientes.",
    "Live Demo": "Demostración",
    "Technical skills": "Habilidades técnicas",
    "The": "El",
    "toolkit.": "conjunto de herramientas.",
    "Technologies and engineering practices I use to develop responsive, maintainable web applications and backend services.": "Tecnologías y prácticas de ingeniería que utilizo para desarrollar aplicaciones web adaptables y servicios backend fáciles de mantener.",
    "Frontend Development": "Desarrollo Front-end",
    "Backend Development": "Desarrollo Back-end",
    "Data & Cloud": "Datos y nube",
    "Engineering & DevOps": "Ingeniería y DevOps",
    "Practical stack · engineering fundamentals · production-ready workflows": "Stack práctico · fundamentos de ingeniería · flujos listos para producción",
    "What I Can Do": "Lo que puedo hacer",
    "Development capabilities focused on practical requirements, maintainable code and user-friendly web experiences.": "Capacidades de desarrollo centradas en requisitos prácticos, código mantenible y experiencias web fáciles de usar.",
    "End-to-end web application development, connecting responsive interfaces, backend services and databases.": "Desarrollo integral de aplicaciones web que conecta interfaces adaptables, servicios backend y bases de datos.",
    "Responsive, accessible user interfaces built with Next.js, React, TypeScript and Tailwind CSS.": "Interfaces de usuario adaptables y accesibles creadas con Next.js, React, TypeScript y Tailwind CSS.",
    "Backend & APIs": "Backend y API",
    "REST API development, request validation, database integration and server-side application logic.": "Desarrollo de API REST, validación de solicitudes, integración de bases de datos y lógica del servidor.",
    "MongoDB Solutions": "Soluciones MongoDB",
    "Document-based data modelling and database integration with MongoDB and Mongoose.": "Modelado de datos basado en documentos e integración de bases de datos con MongoDB y Mongoose.",
    "API Integration": "Integración de API",
    "Reliable integration between frontend applications, backend services and third-party APIs.": "Integración fiable entre aplicaciones frontend, servicios backend y API de terceros.",
    "Machine Learning": "Aprendizaje automático",
    "Academic and project-based machine-learning solutions for data-driven prediction and experimentation.": "Soluciones académicas y de proyectos de aprendizaje automático para predicción basada en datos y experimentación.",
    "Testimonial": "Testimonio",
    "What Customer Says": "Lo que dicen los clientes",
    "Feedback-style presentation designed to showcase professional trust and client experience.": "Presentación de comentarios diseñada para mostrar confianza profesional y experiencia del cliente.",
    "Businessman": "Empresario",
    "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.": "Existen muchas variaciones de pasajes de Lorem Ipsum, pero la mayoría ha sufrido alguna modificación.",
    "A thoughtful developer who communicates clearly and focuses on practical, user-friendly solutions.": "Un desarrollador atento que se comunica con claridad y se centra en soluciones prácticas y fáciles de usar.",
    "Let's build the": "Construyamos la",
    "next thing.": "próxima solución.",
    "Open to Software Developer opportunities, full-stack web projects, academic collaboration and research conversations.": "Abierto a oportunidades como desarrollador de software, proyectos web full-stack, colaboración académica y conversaciones de investigación.",
    "Email me": "Envíame un correo",
    "Your name": "Tu nombre",
    "Enter your name": "Introduce tu nombre",
    "Email address": "Correo electrónico",
    "Subject": "Asunto",
    "What would you like to discuss?": "¿Sobre qué te gustaría hablar?",
    "Message": "Mensaje",
    "Write your message here...": "Escribe tu mensaje aquí...",
    "Sending...": "Enviando...",
    "Send message": "Enviar mensaje",
    "Your message has been sent successfully. Thank you for reaching out!": "Tu mensaje se ha enviado correctamente. ¡Gracias por contactar!",
    "Contact service is not configured yet. Please try again later.": "El servicio de contacto aún no está configurado. Inténtalo más tarde.",
    "Unable to send your message right now.": "No se puede enviar tu mensaje en este momento.",
    "Unable to send your message right now. Please try again.": "No se puede enviar tu mensaje ahora. Inténtalo de nuevo.",
    "Software Engineering · Academic · Research": "Ingeniería de software · Académico · Investigación",
    "Professional CV": "CV profesional",
    "Academic CV": "CV académico",
    "Europass CV": "CV Europass",
    "Connect with me": "Conecta conmigo",
    "Scan the QR code to add me as a friend.": "Escanea el código QR para añadirme como contacto.",
    "Scan to connect": "Escanea para conectar",
    "Open WeChat and scan this QR code.": "Abre WeChat y escanea este código QR.",
    "Close": "Cerrar",
    "Go to homepage": "Ir a la página de inicio",
    "Open navigation menu": "Abrir menú de navegación",
    "Close navigation menu": "Cerrar menú de navegación",
    "PRESENT": "ACTUAL"
  }
};

const originalText = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<Element, Map<string, string>>();

function translateDocument(language: Language) {
  document.documentElement.lang = language.toLowerCase();

  const dictionary = language === "EN" ? {} : translations[language];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return (node.parentElement?.closest("[data-no-translate]"))
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes: Text[] = [];

  while (walker.nextNode()) {
    nodes.push(walker.currentNode as Text);
  }

  nodes.forEach((node) => {
    if (!originalText.has(node)) {
      originalText.set(node, node.nodeValue ?? "");
    }

    const original = originalText.get(node) ?? "";
    const key = original.trim();

    if (!key) return;

    const translated = dictionary[key];
    const nextValue = translated
      ? original.replace(key, translated)
      : original;

    if (node.nodeValue !== nextValue) {
      node.nodeValue = nextValue;
    }
  });

  document.querySelectorAll<HTMLElement>(
    "[placeholder], [aria-label], [title]"
  ).forEach((element) => {
    if (element.closest("[data-no-translate]")) return;
    let originals = originalAttributes.get(element);

    if (!originals) {
      originals = new Map<string, string>();
      originalAttributes.set(element, originals);
    }

    ["placeholder", "aria-label", "title"].forEach((attribute) => {
      const current = element.getAttribute(attribute);

      if (current !== null && !originals!.has(attribute)) {
        originals!.set(attribute, current);
      }

      const original = originals!.get(attribute);
      if (original === undefined) return;

      const nextValue = dictionary[original] ?? original;

      if (current !== nextValue) {
        element.setAttribute(attribute, nextValue);
      }
    });
  });
}

export function LanguageTranslator() {
  useEffect(() => {
    const readLanguage = (): Language => {
      const saved = localStorage.getItem("portfolio-language");

      return saved === "PT" || saved === "FR" || saved === "ES"
        ? saved
        : "EN";
    };

    let language = readLanguage();
    let scheduled = false;

    const applyTranslation = () => {
      scheduled = false;
      translateDocument(language);
    };

    const observer = new MutationObserver(() => {
      if (scheduled) return;

      scheduled = true;
      requestAnimationFrame(applyTranslation);
    });

    translateDocument(language);

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    const onLanguageChange = (event: Event) => {
      const selected = (event as CustomEvent<Language>).detail;

      language =
        selected === "PT" || selected === "FR" || selected === "ES"
          ? selected
          : "EN";

      translateDocument(language);
    };

    window.addEventListener("portfolio-language-change", onLanguageChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio-language-change", onLanguageChange);
    };
  }, []);

  return null;
}
