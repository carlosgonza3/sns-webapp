import { useState } from 'react';

import { Section } from '@/components/layout/Section/Section';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './AboutIntroSection.module.scss';

const panels = [
    {
        id: 'vision',
        label: { en: 'Vision', es: 'VISIÓN' },
        tone: 'coral',
        content: {
            en: 'To become the most trusted nearshore finance and accounting partner for growth-oriented businesses throughout North America.',
            es: 'Convertirnos en el socio ‘nearshore’ de finanzas y contabilidad más confiable para empresas orientadas al crecimiento en toda Norteamérica.',
        },
    },
    {
        id: 'mission',
        label: { en: 'Mission', es: 'MISIÓN' },
        tone: 'cream',
        content: {
            en: 'Empowering businesses through intelligent financial operations, strategic advisory, and technology-driven accounting solutions.',
            es: 'Impulsar el crecimiento de las empresas mediante operaciones financieras inteligentes, asesoría estratégica y soluciones contables impulsadas por tecnología.',
        },
    },
    {
        id: 'about-us',
        label: { en: 'About Us', es: 'SOBRE SUN NEARSHORE' },
        tone: 'lilac',
        content: {
            en: 'Sun Nearshore was created to help growing businesses access enterprise-level financial expertise without the cost and complexity of building an internal finance department. Through a connected ecosystem of people, technology, automation, and strategic leadership, we help organizations operate with greater clarity, efficiency, and confidence.',
            es: 'Sun Nearshore nació para ayudar a empresas en crecimiento a acceder a experiencia financiera de nivel empresarial, sin el costo ni la complejidad de crear un departamento financiero interno. A través de un ecosistema conectado de personas, tecnología, automatización y liderazgo estratégico, ayudamos a las organizaciones a operar con mayor claridad, eficiencia y confianza.',
        },
    },
] as const;

type PanelId = (typeof panels)[number]['id'];

export function AboutIntroSection() {
    const { language } = useLanguage();
    const [activePanel, setActivePanel] =
        useState<PanelId>('about-us');

    return (
        <Section
            className={styles.section}
            contentClassName={styles.sectionContent}
            contained={false}
            fullHeight
        >
            <div className={styles.aboutPanel}>
                <div
                    className={styles.cards}
                    aria-label={
                        language === 'es'
                            ? 'Sobre Sun Nearshore'
                            : 'About Sun Nearshore'
                    }
                >
                    {panels.map((panel) => {
                        const isActive = panel.id === activePanel;
                        const contentId = `${panel.id}-content`;

                        return (
                            <article
                                key={panel.id}
                                className={`${styles.card} ${styles[panel.tone]}`}
                                data-active={isActive ? 'true' : 'false'}
                            >
                                <button
                                    className={styles.cardTrigger}
                                    type="button"
                                    aria-expanded={isActive}
                                    aria-controls={contentId}
                                    onClick={() =>
                                        setActivePanel(panel.id)
                                    }
                                >
                                    <span className={styles.cardLabel}>
                                        {panel.label[language]}
                                    </span>
                                </button>

                                <div
                                    id={contentId}
                                    className={styles.cardContent}
                                    aria-hidden={!isActive}
                                >
                                    {isActive ? (
                                        <p>{panel.content[language]}</p>
                                    ) : null}
                                </div>
                            </article>
                        );
                    })}
                </div>

                <p className={styles.closingStatement}>
                    {language === 'es'
                        ? 'Más que contabilidad. Somos un ecosistema financiero conectado.'
                        : 'More Than Accounting, We are a Connected Financial Ecosystem..'}
                </p>
            </div>
        </Section>
    );
}
