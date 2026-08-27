import { Link } from 'react-router-dom';

import { useLanguage } from '@/i18n/LanguageContext';

import styles from './Footer.module.scss';

export function Footer() {
    const currentYear = new Date().getFullYear();
    const { language, setLanguage } = useLanguage();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p>
                    © {currentYear} SNS.{' '}
                    {language === 'es'
                        ? 'Todos los derechos reservados.'
                        : 'All rights reserved.'}
                </p>

                <nav
                    className={styles.navigation}
                    aria-label={
                        language === 'es'
                            ? 'Navegación del pie de página'
                            : 'Footer navigation'
                    }
                >
                    <Link to="/">
                        {language === 'es' ? 'Inicio' : 'Home'}
                    </Link>
                    <Link to="/about">
                        {language === 'es' ? 'Nosotros' : 'About Us'}
                    </Link>
                    <Link to="/services">
                        {language === 'es' ? 'Servicios' : 'Services'}
                    </Link>
                    <Link to="/packages">
                        {language === 'es' ? 'Paquetes' : 'Packages'}
                    </Link>
                    <Link to="/#contact">
                        {language === 'es' ? 'Contacto' : 'Contact'}
                    </Link>
                </nav>

                <div
                    className={styles.languageToggle}
                    role="group"
                    aria-label={
                        language === 'es'
                            ? 'Seleccionar idioma'
                            : 'Select language'
                    }
                >
                    <button
                        type="button"
                        data-active={language === 'en'}
                        aria-pressed={language === 'en'}
                        onClick={() => setLanguage('en')}
                    >
                        EN
                    </button>
                    <span aria-hidden="true">/</span>
                    <button
                        type="button"
                        data-active={language === 'es'}
                        aria-pressed={language === 'es'}
                        onClick={() => setLanguage('es')}
                    >
                        ES
                    </button>
                </div>
            </div>
        </footer>
    );
}
