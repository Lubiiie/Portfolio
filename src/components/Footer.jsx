import { useState } from 'react';

const styles = {
    footer: {
        backgroundColor: '#FFFFFF',
        padding: '60px 80px',
        marginTop: '80px',
        borderTopLeftRadius: '50px',
        borderTopRightRadius: '50px',
        boxShadow: '0 -10px 30px rgba(0,0,0,0.02)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px'
    },
    socialsContainer: {
        display: 'flex',
        gap: '20px',
    },
    button: {
        textDecoration: 'none',
        backgroundColor: '#939AFF',
        color: 'white',
        padding: '10px 25px',
        borderRadius: '12px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'inline-block',
    }
};

function Footer() {
    // On gère l'état du hover pour chaque bouton
    const [hoveredBtn, setHoveredBtn] = useState(null);

    const socialLinks = [
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/agathe-courtois-5a9546358/' },
        { name: 'GitHub', url: 'https://github.com/Lubiiie' }
    ];

    return (
        <footer style={styles.footer}>
            <img
                src="/logo.webp"
                alt="Logo Lubie"
                style={{ height: '90px', width: 'auto' }}
            />

            <div style={styles.socialsContainer}>
                {socialLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.url}
                        target="_blank" // Ouvre dans un nouvel onglet
                        rel="noopener noreferrer" // Sécurité
                        onMouseEnter={() => setHoveredBtn(link.name)}
                        onMouseLeave={() => setHoveredBtn(null)}
                        style={{
                            ...styles.button,
                            backgroundColor: hoveredBtn === link.name ? '#7A82FF' : '#939AFF',
                            transform: hoveredBtn === link.name ? 'scale(1.05)' : 'scale(1)',
                            boxShadow: hoveredBtn === link.name ? '0 5px 15px rgba(147, 154, 255, 0.4)' : 'none',
                        }}
                    >
                        {link.name}
                    </a>
                ))}
            </div>

            <p style={{ color: '#666', maxWidth: '400px', textAlign: 'center' }}>
                Créons ensemble quelque chose d'incroyable.
            </p>

            <div style={{ color: '#AAA', fontSize: '0.9rem' }}>
                © {new Date().getFullYear()} Lubie - React
            </div>
        </footer>
    );
}

export default Footer;