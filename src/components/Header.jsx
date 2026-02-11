import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const styles = {
    header: (isMobile) => ({
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: isMobile ? '15px 20px' : '15px 80px',
        backgroundColor: 'rgba(248, 249, 255, 0.8)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        gap: isMobile ? '15px' : '0'
    }),
    nav: (isMobile) => ({
        display: 'flex',
        gap: isMobile ? '20px' : '40px',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap'
    }),
    link: {
        textDecoration: 'none',
        color: '#333',
        fontWeight: '600',
        fontSize: '1.1rem',
        position: 'relative',
        transition: 'color 0.3s ease',
    },
    contactBtn: {
        backgroundColor: '#939AFF',
        color: 'white',
        border: 'none',
        padding: '10px 25px',
        borderRadius: '12px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    }
};

function Header() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [hoveredLink, setHoveredLink] = useState(null);
    const [btnHover, setBtnHover] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const navLinks = [
        { name: 'Accueil', path: '/' },
        { name: 'À propos', path: '/a-propos' },
        { name: 'Portfolio', path: '/portfolio' }
    ];

    return (
        <header style={styles.header(isMobile)}>
            <Link to="/">
                <img src="/logo.webp" alt="Logo" style={{ height: '80px', width: 'auto' }} />
            </Link>

            <nav style={styles.nav(isMobile)}>
                {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            onMouseEnter={() => setHoveredLink(link.name)}
                            onMouseLeave={() => setHoveredLink(null)}
                            style={{
                                ...styles.link,
                                color: (hoveredLink === link.name || isActive) ? '#939AFF' : '#333',
                            }}
                        >
                            {link.name}
                            <span style={{
                                position: 'absolute',
                                bottom: '-5px',
                                left: 0,
                                width: (hoveredLink === link.name || isActive) ? '100%' : '0%',
                                height: '2px',
                                backgroundColor: '#939AFF',
                                transition: 'width 0.3s ease'
                            }} />
                        </Link>
                    );
                })}
                <Link to="/contact" style={{ textDecoration: 'none' }}>
                    <button
                        onMouseEnter={() => setBtnHover(true)}
                        onMouseLeave={() => setBtnHover(false)}
                        style={{
                            ...styles.contactBtn,
                            backgroundColor: btnHover ? '#7A82FF' : '#939AFF',
                            transform: btnHover ? 'scale(1.05)' : 'scale(1)',
                        }}
                    >
                        Contact
                    </button>
                </Link>
            </nav>
        </header>
    );
}

export default Header;