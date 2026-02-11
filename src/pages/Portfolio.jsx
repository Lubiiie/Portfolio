import { useState, useEffect } from 'react';

const styles = {
    container: (isMobile) => ({
        padding: isMobile ? '40px 20px' : '60px 80px',
        backgroundColor: '#F8F9FF',
        minHeight: '100vh',
    }),
    title: (isMobile) => ({
        fontSize: isMobile ? '2.2rem' : '3rem',
        color: '#4A5D4E',
        marginBottom: '15px',
        fontWeight: 'bold',
        textAlign: isMobile ? 'center' : 'left'
    }),
    subtitle: (isMobile) => ({
        fontSize: '1.2rem',
        color: '#666',
        marginBottom: '50px',
        maxWidth: '700px',
        textAlign: isMobile ? 'center' : 'left'
    }),
    grid: (isMobile) => ({
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: isMobile ? '25px' : '40px',
    }),
    card: {
        backgroundColor: 'white',
        borderRadius: '40px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
        transition: 'all 0.4s ease',
        cursor: 'pointer',
        border: '1px solid #F0F2FF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
    },
    imageContainer: {
        width: '100%',
        height: '220px',
        backgroundColor: '#E0E4FF',
        overflow: 'hidden',
        position: 'relative'
    },
    cardContent: {
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px',
        flex: 1
    },
    tagContainer: {
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        justifyContent: 'center'
    },
    tag: {
        padding: '5px 12px',
        borderRadius: '12px',
        fontSize: '0.75rem',
        fontWeight: '700',
        backgroundColor: '#F0F2FF',
        color: '#939AFF'
    },
    cardTitle: {
        fontSize: '1.5rem',
        color: '#4A5D4E',
        margin: 0
    },
    cardDesc: {
        color: '#777',
        fontSize: '0.95rem',
        lineHeight: '1.5',
        margin: 0
    },
    cardButton: {
        backgroundColor: '#939AFF',
        color: 'white',
        padding: '12px 25px',
        borderRadius: '12px',
        fontWeight: '600',
        marginTop: '10px',
        display: 'inline-block',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
    },
    statusBadge: {
        position: 'absolute',
        top: '15px',
        right: '15px',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: '5px 12px',
        borderRadius: '20px',
        fontSize: '0.7rem',
        fontWeight: 'bold',
        color: '#FF9500',
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        zIndex: 2
    }
};

function Portfolio() {
    const [hoveredId, setHoveredId] = useState(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const projects = [
        {
            id: 1,
            title: "Site E-commerce - Cafthé",
            desc: "Développement d'une boutique en ligne de thés et cafés. Focus sur l'expérience utilisateur.",
            tags: ["React", "CSS", "UI/UX", "PHP", "Merise"],
            img: "/project1.webp",
            status: "En cours",
            link: "#"
        },
        {
            id: 2,
            title: "Site intranet - 17 ODD",
            desc: "Développement d'un site intranet pour le Conseil Départemental de Loir-et-Cher.",
            tags: ["Wordpress", "CMS", "UI/UX"],
            img: "/ODD.webp",
            link: "https://odd.acourtois.dev-campus.fr/accueil/"
        },
        {
            id: 3,
            title: "Mon premier Portfolio",
            desc: "Développement de mon premier portfolio. Découverte de Wordpress.",
            tags: ["Wordpress", "CMS", "UI/UX"],
            img: "/Portfolio.webp",
            link: "https://portfolio.acourtois.dev-campus.fr/"
        }
    ];

    return (
        <div style={styles.container(isMobile)}>
            <style>
                {`
                @keyframes pulse-orange {
                    0% { opacity: 1; }
                    50% { opacity: 0.5; }
                    100% { opacity: 1; }
                }
                `}
            </style>

            <h1 style={styles.title(isMobile)}>Mes Projets 🚀</h1>
            <p style={styles.subtitle(isMobile)}>
                Découvrez mes réalisations techniques. Chaque projet est une étape de mon apprentissage.
            </p>

            <div style={styles.grid(isMobile)}>
                {projects.map((project) => (
                    <div
                        key={project.id}
                        style={{
                            ...styles.card,
                            transform: (!isMobile && hoveredId === project.id) ? 'translateY(-15px)' : 'translateY(0)',
                            boxShadow: hoveredId === project.id ? '0 20px 40px rgba(147, 154, 255, 0.15)' : styles.card.boxShadow
                        }}
                        onMouseEnter={() => setHoveredId(project.id)}
                        onMouseLeave={() => setHoveredId(null)}
                    >
                        <div style={styles.imageContainer}>
                            {project.status && (
                                <div style={styles.statusBadge}>
                                    <span style={{
                                        height: '8px',
                                        width: '8px',
                                        backgroundColor: '#FF9500',
                                        borderRadius: '50%',
                                        animation: 'pulse-orange 1.5s infinite'
                                    }} />
                                    {project.status}
                                </div>
                            )}
                            <div style={{
                                width: '100%',
                                height: '100%',
                                background: `url(${project.img}) center/cover no-repeat`,
                                transition: 'transform 0.5s ease',
                                transform: hoveredId === project.id ? 'scale(1.1)' : 'scale(1)'
                            }} />
                        </div>

                        <div style={styles.cardContent}>
                            <div style={styles.tagContainer}>
                                {project.tags.map(tag => (
                                    <span key={tag} style={styles.tag}>{tag}</span>
                                ))}
                            </div>
                            <h3 style={styles.cardTitle}>{project.title}</h3>
                            <p style={styles.cardDesc}>{project.desc}</p>

                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    ...styles.cardButton,
                                    backgroundColor: hoveredId === project.id ? '#7A82FF' : '#939AFF',
                                    transform: hoveredId === project.id ? 'scale(1.05)' : 'scale(1)'
                                }}
                            >
                                {project.status === "En cours" ? "Voir le projet →" : "Voir le projet →"}
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Portfolio;