import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const styles = {
    container: (isMobile) => ({
        padding: isMobile ? '40px 20px' : '60px 80px',
        backgroundColor: '#F8F9FF',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    }),
    title: (isMobile) => ({
        fontSize: isMobile ? '2.2rem' : '3rem',
        color: '#4A5D4E',
        marginBottom: '40px',
        fontWeight: 'bold',
        textAlign: 'center'
    }),
    contentWrapper: (isMobile) => ({
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1.2fr 0.8fr',
        gap: isMobile ? '30px' : '50px',
        width: '100%',
        maxWidth: '1100px'
    }),
    card: (isMobile) => ({
        backgroundColor: 'white',
        padding: isMobile ? '30px 20px' : '40px',
        borderRadius: '40px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
    }),
    input: {
        width: '100%',
        padding: '15px',
        borderRadius: '12px',
        border: '1px solid #E0E4FF',
        marginBottom: '20px',
        fontSize: '1rem',
        outline: 'none',
        backgroundColor: '#FBFBFF'
    },
    button: {
        backgroundColor: '#939AFF',
        color: 'white',
        border: 'none',
        padding: '15px 30px',
        borderRadius: '14px',
        fontSize: '1.1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        width: '100%'
    },
    socialLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        textDecoration: 'none',
        color: '#4A5D4E',
        fontSize: '1.1rem',
        marginBottom: '20px',
        padding: '15px',
        borderRadius: '15px',
        backgroundColor: '#F8F9FF',
        transition: 'transform 0.2s ease'
    }
};

function Contact() {
    const form = useRef();
    const [btnHover, setBtnHover] = useState(false);
    const [status, setStatus] = useState('');
    const [isMobile, setIsMobile] = useState(window.innerWidth < 850);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 850);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            'service_48oek5w',
            'template_ed57wmt',
            form.current,
            'bqyrI8aFuqb6BjlNh'
        )
            .then(() => {
                setStatus('Message envoyé avec succès ! ✨');
                form.current.reset();
            }, (error) => {
                setStatus('Erreur lors de l\'envoi... 😕');
            });
    };

    return (
        <div style={styles.container(isMobile)}>
            <h1 style={styles.title(isMobile)}>Contactez-moi ✉️</h1>

            <div style={styles.contentWrapper(isMobile)}>
                {/* FORMULAIRE */}
                <div style={styles.card(isMobile)}>
                    <form ref={form} onSubmit={sendEmail}>
                        <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4A5D4E'}}>Nom</label>
                        <input type="text" name="user_name" style={styles.input} required placeholder="Votre nom" />

                        <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4A5D4E'}}>Email</label>
                        <input type="email" name="user_email" style={styles.input} required placeholder="votre@email.com" />

                        <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4A5D4E'}}>Message</label>
                        <textarea name="message" style={{...styles.input, height: '150px', resize: 'none'}} required placeholder="Votre projet..." />

                        <button
                            type="submit"
                            onMouseEnter={() => setBtnHover(true)}
                            onMouseLeave={() => setBtnHover(false)}
                            style={{
                                ...styles.button,
                                backgroundColor: btnHover ? '#7A82FF' : '#939AFF',
                                transform: (!isMobile && btnHover) ? 'translateY(-3px)' : 'none'
                            }}
                        >
                            Envoyer le message
                        </button>
                    </form>
                    {status && <p style={{marginTop: '15px', textAlign: 'center', color: '#939AFF', fontWeight: '500'}}>{status}</p>}
                </div>

                {/* RÉSEAUX SOCIAUX */}
                <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                    <div style={styles.card(isMobile)}>
                        <h3 style={{marginBottom: '20px', color: '#4A5D4E', textAlign: isMobile ? 'center' : 'left'}}>Retrouvez-moi sur</h3>

                        <a href="https://linkedin.com/in/agathe-courtois-5a9546358/" target="_blank" rel="noreferrer" style={styles.socialLink}
                           onMouseEnter={(e) => !isMobile && (e.currentTarget.style.transform = 'translateX(10px)')}
                           onMouseLeave={(e) => !isMobile && (e.currentTarget.style.transform = 'translateX(0)')}>
                            <span>🔗</span> LinkedIn
                        </a>

                        <a href="https://github.com/Lubiiie" target="_blank" rel="noreferrer" style={styles.socialLink}
                           onMouseEnter={(e) => !isMobile && (e.currentTarget.style.transform = 'translateX(10px)')}
                           onMouseLeave={(e) => !isMobile && (e.currentTarget.style.transform = 'translateX(0)')}>
                            <span>💻</span> GitHub
                        </a>
                    </div>

                    <div style={{...styles.card(isMobile), backgroundColor: '#939AFF', color: 'white', textAlign: 'center'}}>
                        <p style={{margin: 0, fontSize: '1.1rem', lineHeight: '1.5'}}>
                            Actuellement à la recherche d'une <strong>alternance</strong> pour <strong>Avril 2026</strong> ! 💪
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;