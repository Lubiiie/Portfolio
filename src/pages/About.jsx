import { useState, useEffect } from 'react';

const styles = {
    container: (isMobile) => ({
        padding: isMobile ? '40px 20px' : '60px 80px',
        backgroundColor: '#F8F9FF',
        minHeight: '100vh',
    }),
    section: (isMobile) => ({
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'center',
        gap: isMobile ? '40px' : '60px',
        marginBottom: isMobile ? '60px' : '100px',
    }),
    title: (isMobile) => ({
        fontSize: isMobile ? '2.2rem' : '3rem',
        color: '#4A5D4E',
        marginBottom: '20px',
        fontWeight: 'bold',
        textAlign: isMobile ? 'center' : 'left'
    }),
    text: (isMobile) => ({
        fontSize: isMobile ? '1.1rem' : '1.2rem',
        lineHeight: '1.6',
        color: '#666',
        marginBottom: '30px',
        textAlign: isMobile ? 'center' : 'left'
    }),
    cvButton: (isMobile) => ({
        textDecoration: 'none',
        display: isMobile ? 'block' : 'inline-block',
        textAlign: 'center',
        backgroundColor: '#939AFF',
        color: 'white',
        padding: '16px 35px',
        borderRadius: '14px',
        fontSize: '1.1rem',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
    }),
    cardGrid: (isMobile) => ({
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: '30px',
    }),
    card: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '40px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
        transition: 'all 0.3s ease',
    },
    cardTitle: {
        color: '#939AFF',
        fontSize: '1.6rem',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    }
};

function About() {
    const [hoverCard, setHoverCard] = useState(null);
    const [btnHover, setBtnHover] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 850);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 850);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div style={styles.container(isMobile)}>
            {/* SECTION PARCOURS */}
            <section style={styles.section(isMobile)}>
                <div style={{ flex: 1 }}>
                    <h2 style={styles.title(isMobile)}>Mon parcours</h2>
                    <p style={styles.text(isMobile)}>
                        Après des études en économie et deux années passées comme assistante en préfecture, j’ai choisi d’entreprendre une reconversion dans le développement web et le web mobile.
                        Passionnée depuis toujours par l’univers du numérique et l’évolution d’Internet, j’aime comprendre comment les choses fonctionnent, concevoir, coder, tester et améliorer. Mon apprentissage, à la fois autodidacte et enrichi par un stage au sein d’une micro-entreprise, m’a permis d’acquérir une première expérience concrète du métier.
                    </p>

                    <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
                        <a
                            href="/CV_Agathe_Dev.pdf"
                            download="CV_Agathe_Dev.pdf"
                            onMouseEnter={() => setBtnHover(true)}
                            onMouseLeave={() => setBtnHover(false)}
                            style={{
                                ...styles.cvButton(isMobile),
                                boxShadow: btnHover ? '0 10px 20px rgba(147, 154, 255, 0.4)' : 'none',
                                transform: (!isMobile && btnHover) ? 'translateY(-3px)' : 'translateY(0)',
                                backgroundColor: btnHover ? '#7A82FF' : '#939AFF'
                            }}
                        >
                            Télécharger mon CV
                        </a>
                    </div>
                </div>
                <img
                    src="/avatar.webp"
                    alt="Agathe"
                    style={{
                        width: isMobile ? '100%' : '450px',
                        maxWidth: '450px',
                        borderRadius: '50px',
                        filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.05))'
                    }}
                />
            </section>

            {/* SECTION COMPÉTENCES */}
            <div style={styles.cardGrid(isMobile)}>
                {/* Soft Skills */}
                <div
                    style={{
                        ...styles.card,
                        transform: (!isMobile && hoverCard === 1) ? 'translateY(-10px)' : 'none'
                    }}
                    onMouseEnter={() => setHoverCard(1)}
                    onMouseLeave={() => setHoverCard(null)}
                >
                    <h3 style={styles.cardTitle}>✨ Soft Skills</h3>
                    <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.2', color: '#555', fontSize: '1.1rem' }}>
                        {['Curieuse', 'Sens du détail', 'Créative', 'Écoute & Communication', 'Adaptation', 'Autonome'].map(s => (
                            <li key={s}>• {s}</li>
                        ))}
                    </ul>
                </div>

                {/* Tech Stack */}
                <div
                    style={{
                        ...styles.card,
                        transform: (!isMobile && hoverCard === 2) ? 'translateY(-10px)' : 'none'
                    }}
                    onMouseEnter={() => setHoverCard(2)}
                    onMouseLeave={() => setHoverCard(null)}
                >
                    <h3 style={styles.cardTitle}>💻 Tech Stack</h3>
                    <div style={{ lineHeight: '1.6', color: '#555', fontSize: '1.05rem' }}>

                        <div style={{ marginBottom: '20px' }}>
                            <strong style={{ color: '#333', display: 'block', marginBottom: '5px' }}>
                                Développement Web (Front & Back)
                            </strong>
                            <p style={{ margin: 0 }}>
                                <strong>Langages :</strong> JS, PHP, HTML, CSS, Python<br />
                                <strong>Frameworks :</strong> React JS, Node.js, Tailwind CSS<br />
                                <strong>CMS :</strong> WordPress
                            </p>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <strong style={{ color: '#333', display: 'block', marginBottom: '5px' }}>
                                Conception & Données
                            </strong>
                            <p style={{ margin: 0 }}>
                                <strong>Méthodologie :</strong> Merise<br />
                                <strong>Gestion de données :</strong> MySQL, NoSQL
                            </p>
                        </div>

                        <div>
                            <strong style={{ color: '#333', display: 'block', marginBottom: '5px' }}>
                                Design & Outils
                            </strong>
                            <p style={{ margin: 0 }}>
                                <strong>UI/UX :</strong> Figma<br />
                                GitHub, Git, Trello, VS Code, JetBrains
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;