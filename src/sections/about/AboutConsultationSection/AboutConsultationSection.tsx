import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Section } from '@/components/layout/Section/Section';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './AboutConsultationSection.module.scss';

export function AboutConsultationSection() {
    const { language } = useLanguage();
    return (
        <Section
            id="about-consultation"
            className={styles.section}
            contentClassName={styles.sectionContent}
            contained={false}
            fullHeight
        >
            <div className={styles.stage}>
                <div
                    className={styles.gradientCircle}
                    aria-hidden="true"
                />

                <h2 className={styles.circleHeading}>
                    {language === 'es' ? (
                        <>
                            <span>¿LISTO PARA CONSTRUIR UNA</span>
                            <span>FUNCIÓN FINANCIERA MÁS</span>
                            <span>INTELIGENTE?</span>
                        </>
                    ) : (
                        <>
                            <span>Ready to build a</span>
                            <span>smarter finance</span>
                            <span>function?</span>
                        </>
                    )}
                </h2>

                <div className={styles.calloutCircle}>
                    <p>
                        {language === 'es' ? (
                            <>Obtén la claridad financiera, la eficiencia operativa y el respaldo que tu empresa necesita para crecer con confianza.</>
                        ) : (
                            <>Gain the strategic support your<br />business needs to scale with<br />confidence.</>
                        )}
                    </p>

                    <Link
                        className={styles.consultationButton}
                        to="/#contact"
                    >
                        <span>
                            {language === 'es'
                                ? 'Consultar con un Asesor'
                                : 'Contact Us'}
                        </span>
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </Section>
    );
}
