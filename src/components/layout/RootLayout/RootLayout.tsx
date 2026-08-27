import { useEffect } from 'react';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Outlet } from 'react-router-dom';

import { Footer } from '@/components/layout/Footer/Footer';
import { Header } from '@/components/layout/Header/Header';
import { useScrollToTop } from '@/hooks/useScrollToTop';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './RootLayout.module.scss';

export function RootLayout() {
    useScrollToTop();
    const { language } = useLanguage();

    useEffect(() => {
        const frameId = window.requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });

        return () => {
            window.cancelAnimationFrame(frameId);
        };
    }, [language]);

    return (
        <div className={styles.site}>
            <a className={styles.skipLink} href="#main-content">
                {language === 'es'
                    ? 'Saltar al contenido principal'
                    : 'Skip to main content'}
            </a>

            <Header />

            <div className={styles.page}>
                <Outlet />
            </div>

            <Footer />
        </div>
    );
}
