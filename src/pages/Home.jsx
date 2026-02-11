import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
    const [cvHover, setCvHover] = useState(false);
    const [cardHover, setCardHover] = useState(null);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 900);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const styles = {
        container: { backgroundColor: '#F8F9FF' },
        heroSection: {
            display: 'flex',
            flexDirection: isMobile ? 'column-reverse' : 'row',
            alignItems: 'center',
            padding: isMobile ? '40px 20px' : '40px 80px',
            gap: '40px'
        },
        teasingSection: {
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: '30px',
            padding: isMobile ? '20px' : '0 80px 80px 80px',
        },
        cvButton: {
            textDecoration: 'none',
            display: 'inline-block',
            backgroundColor: '#939AFF',
            color: 'white',
            padding: '16px 35px',
            borderRadius: '14px',
            fontWeight: '600',
            transition: 'all 0.3s ease',
        },
        teaseCard: {
            backgroundColor: 'white',
            padding: '40px',
            borderRadius: '40px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
            transition: 'all 0.3s ease',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.heroSection}>
                <div style={{ flex: 1, textAlign: isMobile ? 'center' : 'left' }}>
                    <h1 style={{fontSize: isMobile ? '2.5rem' : '3.5rem', fontWeight: 'bold'}}>Bonjour, je suis Agathe 💡</h1>
                    <h2 style={{fontSize: isMobile ? '1.8rem' : '2.5rem', color: '#939AFF', marginBottom: '20px'}}>Développeuse Web & Mobile.</h2>
                    <p style={{fontSize: '1.2rem', color: '#666', marginBottom: '30px'}}>Passionnée par le numérique, j'aime concevoir des projets fluides et ergonomiques.</p>
                    <a href="/CV_Agathe_Dev.pdf" download style={styles.cvButton}>Télécharger mon CV</a>
                </div>
                <div style={{flex: 1, textAlign: 'center'}}>
                    <img src="/avatar.webp" alt="Agathe" style={{ width: '100%', maxWidth: '450px' }} />
                </div>
            </div>

            <div style={styles.teasingSection}>
                {[{t: "Mon Parcours", p: "/a-propos", e: "💪"}, {t: "Mes Projets", p: "/portfolio", e: "🚀"}].map((item, i) => (
                    <Link key={i} to={item.p} style={styles.teaseCard}>
                        <span style={{ fontSize: '2.5rem' }}>{item.e}</span>
                        <h3 style={{ color: '#4A5D4E', margin: '15px 0' }}>{item.t}</h3>
                        <span style={{ backgroundColor: '#939AFF', color: 'white', padding: '12px 25px', borderRadius: '12px' }}>Voir plus —→</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
export default Home;