import { Link } from 'react-router-dom';

import { Section } from '@/components/layout/Section/Section';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './ServicesHeroSection.module.scss';

const services = [
    {
        title: 'Accounting Operations',
        description:
            'Create stronger financial operations that support better decisions and sustainable growth.',
        href: '/services/accounting-operations',
    },
    {
        title: 'Compliance Services',
        description:
            'Protect your business with proactive compliance and effective risk management.',
        href: '/services/compliance-services',
    },
    {
        title: 'Financial Advisory',
        description:
            'Strategic financial guidance for clearer decisions, stronger performance, and long-term growth.',
        href: '/services/financial-advisory',
    },
    {
        title: 'Technology & Automation',
        description:
            'Intelligent systems and automation that create more efficient finance operations.',
        href: '/services/technology-automation',
    },
] as const;

const spanishServices = [
    {
        title: 'Operaciones Contables',
        description: 'Construye operaciones financieras más sólidas que impulsen mejores decisiones y un crecimiento sostenible.',
        href: '/services/accounting-operations',
    },
    {
        title: 'Servicios de Cumplimiento',
        description: 'Protege tu empresa mediante un cumplimiento proactivo y una gestión eficaz del riesgo.',
        href: '/services/compliance-services',
    },
    {
        title: 'Asesoría Financiera',
        description: 'Orientación financiera estratégica para tomar mejores decisiones, fortalecer el desempeño e impulsar el crecimiento a largo plazo.',
        href: '/services/financial-advisory',
    },
    {
        title: 'Tecnología y Automatización',
        description: 'Sistemas inteligentes y automatización para crear operaciones financieras más eficientes.',
        href: '/services/technology-automation',
    },
] as const;

export function ServicesHeroSection() {
    const { language } = useLanguage();
    const localizedServices = language === 'es' ? spanishServices : services;
    return (
        <Section
            id="services-overview"
            className={styles.section}
            contentClassName={styles.sectionContent}
            contained={false}
            fullHeight
        >
            <div className={styles.servicesPanel}>
                <div className={styles.intro}>
                    <h1>
                        <span>{language === 'es' ? 'NUESTROS' : 'Our'}</span>
                        <span>{language === 'es' ? 'SERVICIOS' : 'Services'}</span>
                    </h1>

                    <p>
                        {language === 'es'
                            ? 'En Sun Nearshore construimos ecosistemas financieros conectados. Al combinar operaciones contables, cumplimiento normativo y automatización inteligente, ofrecemos servicios financieros integrales diseñados para ayudar a las empresas a operar de manera eficiente, obtener claridad financiera y crecer con confianza.'
                            : 'At Sun Nearshore, we build connected financial ecosystems. By combining accounting operations, compliance, strategic advisory, and intelligent automation, we provide integrated finance operations services designed to help businesses operate efficiently, gain financial clarity, and scale with confidence.'}
                    </p>
                </div>

                <div
                    className={styles.cards}
                    aria-label={
                        language === 'es'
                            ? 'Categorías de servicios'
                            : 'Service categories'
                    }
                >
                    {localizedServices.map((service) => (
                        <article
                            key={service.title}
                            className={styles.card}
                        >
                            <h2>{service.title}</h2>
                            <p>{service.description}</p>
                            <Link to={service.href}>
                                {language === 'es' ? 'Conozca más' : 'Learn more'}
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </Section>
    );
}
