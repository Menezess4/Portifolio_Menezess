export const siteLinks = { 
    email: "gutamenezes16@gmail.com",
    github: "https://github.com/Menezess4",
    Linkedin: "https://www.linkedin.com/in/gustavo-menezes-06a38630b/"
}

export const portifolioConteudo = {
    nav:{
        sobre:"01. Sobre",
        skills:"02. Habilidades",
        projetos:"03. projetos",
        formação:"04. Formação",
        contato: "05. Contato",
    },
    hero: {
        status: "Disponível para estágios e oportunidades",
        nome: "Gustavo Menezes",
        role: "Redes de Computadores | Desenvolvedor Web Full Stack",
        summary: "Sou um estudante de Redes de Computadores e Desenvolvedor Web Full Stack, apaixonado por tecnologia e inovação. Com habilidades em desenvolvimento web, estou sempre em busca de novos desafios e oportunidades para aplicar meus conhecimentos e contribuir para projetos significativos.",
        ctaPrimary: "Ver Projetos",
        ctaCopy: "Copiar Email",
},
    about: {
        index: "01.",
        title: "Sobre",
        paragraphs: [
            "Minha trajetória une a base prática de desenvolvimento web adquirida na formação técnica em Informática para Internet com a arquitetura de redes, protocolos e administração de sistemas estudados na FATEC Suzano.",
            "Atualmente participo do programa Transforme-se (Instituto PROA e Serasa Experian), onde aprofundo práticas modernas de front-end, versionamento com Git/GitHub e entrega orientada a produto.",
            "Busco oportunidades para aplicar minhas habilidades em desenvolvimento, contribuindo para projetos, enquanto continuo expandindo meu conhecimento em tecnologia no geral"
        ],
        highlights: [
            {label: "Localização", value: "São Paulo, Brasil"},
            {label: "Formação", value: "FATEC Suzano - Redes de Computadores"},
            {label: "Idiomas", value: "Português (Nativo), Inglês (B1)"},
        ]
    },
    skills: { 
        index: "02",
        title: "Habilidades",
        grupos: [
            {
            category:"Front-End", 
            skills: ["HTML", "CSS", "JavaScript", "TailwindCSS", "Figma", "Android Studio"]
            },
            {
            category:"Back-End",    
            skills: ["Python", "Node.js", "MySQL", "SQLite", "Flask"]
            },
            {
            category:"Redes e Infraestrutura",
            skills: ["TCP/IP", "HTTP/HTTPS", "Modelo OSI", "Cisco Packet Tracer", "Sub-Redes e Mascara de Rede"]
            }
        ]
    },
    projects: {
        index: "03",
        title: "Projetos",
        subtitle: "Alguns dos meus projetos recentes, Clique para ver mais detalhes.",
        filters: [
            {label: "Todos", id:"all"},
            {label: "web", id:"web"},
            {label: "redes", id:"redes"}
        ],
        caseStudyCta: "Ver Estudo de Caso ↗",
        items: [
            {
                id: "StockUp",
                index: "01",
                title: "StockUp — Sistema de Controle de Estoque",
                summary: "Aplicação web para gerenciamento de estoque, permitindo cadastro de produtos, controle de entradas e saídas, e geração de relatórios.",
                category: "web",
                categoryLabel: "Web",
                stack: ["HTML", "CSS/TAILWIND", "JavaScript", "Firebase"],
                year: "2026",
                repoUrl: "https://github.com/CrisStacksXp/StockUp-ProaSP15-2026-2Semestre"


            },
            {
                id: "FinAI",
                index: "02",
                title: "FinAI - Chatbot Financeiro com Inteligencia Artificial",
                category: "web",
                categoryLabel: "Web",
                year: "2026",
            },
            {
                id: "BSrouter",
                index: "03",
                title: "BSrouter"
            }
        ],
    }
}