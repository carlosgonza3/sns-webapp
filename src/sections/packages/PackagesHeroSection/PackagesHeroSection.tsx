import { Link } from 'react-router-dom';

import { Section } from '@/components/layout/Section/Section';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './PackagesHeroSection.module.scss';

const accessibleRoles = [
    'Staff Accountant',
    'Senior Accountant',
    'Controller',
    'FP&A Analyst',
    'Process Automation Specialist',
    'Fractional CFO',
] as const;

const packages = [
    {
        number: '01',
        titleLead: 'Essential',
        titleRest: 'Accounting',
        href: '/packages/essential-accounting',
    },
    {
        number: '02',
        titleLead: 'Growth',
        titleRest: 'Finance',
        href: '/packages/growth-finance',
    },
    {
        number: '03',
        titleLead: 'Strategic',
        titleRest: 'CFO Package',
        href: '/packages/strategic-cfo',
    },
] as const;

const spanishRoles = [
    'Contador Staff',
    'Contador Senior',
    'Controller',
    'Analista FP&A',
    'CFO Fraccional',
    'Especialista en Automatización de Procesos',
] as const;

const spanishPackages = [
    { number: '01', titleLead: 'Contabilidad', titleRest: 'Esencial', href: '/packages/essential-accounting' },
    { number: '02', titleLead: 'Finanzas para el', titleRest: 'Crecimiento', href: '/packages/growth-finance' },
    { number: '03', titleLead: 'Paquete Estratégico', titleRest: 'de CFO', href: '/packages/strategic-cfo' },
] as const;

export function PackagesHeroSection() {
    const { language } = useLanguage();
    const localizedRoles = language === 'es' ? spanishRoles : accessibleRoles;
    const localizedPackages = language === 'es' ? spanishPackages : packages;
    return (
        <Section
            id="packages-overview"
            className={styles.section}
            contentClassName={styles.sectionContent}
            contained={false}
            fullHeight
        >
            <div className={styles.packagesPanel}>
                <div
                    className={styles.gradientOrb}
                    aria-hidden="true"
                />

                <div className={styles.intro}>
                    <div className={styles.introGlass}>
                        <h1>
                            {language === 'es'
                                ? 'ENCUENTRA EL PAQUETE IDEAL PARA IMPULSAR EL CRECIMIENTO DE TU EMPRESA'
                                : 'Find the right package for your journey'}
                        </h1>

                        <p>
                            {language === 'es'
                                ? 'Ya sea que estés construyendo tu base financiera, expandiendo tus operaciones o necesites liderazgo ejecutivo, Sun Nearshore ofrece soluciones flexibles que evolucionan junto con tu negocio.'
                                : <>Whether you&apos;re building your financial foundation, scaling operations, or seeking executive-level financial leadership, Sun Nearshore provides flexible solutions designed to evolve alongside your business.</>}
                        </p>
                    </div>

                    <div className={styles.highlightPanel}>
                        <p className={styles.emphasis}>
                            {language === 'es'
                                ? 'A diferencia de los proveedores tradicionales, Sun Nearshore ofrece un ecosistema financiero completamente integrado diseñado para respaldar cada etapa de crecimiento.'
                                : 'Unlike traditional service providers, Sun Nearshore offers a fully integrated finance ecosystem designed to support every stage of growth.'}
                        </p>

                        <div className={styles.access}>
                            <span>
                                {language === 'es'
                                    ? 'Nuestros clientes tienen acceso a:'
                                    : 'Clients gain access to:'}
                            </span>
                            <div className={styles.roleList}>
                                {localizedRoles.map((role) => (
                                    <span key={role}>{role}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.packageArea}>
                    <p>
                        {language === 'es'
                            ? 'Todos trabajando en conjunto mediante una única alianza estratégica.'
                            : 'All working together through a single strategic partnership.'}
                    </p>

                    <span className={styles.mobileExplore}>
                        {language === 'es' ? 'Opciones' : 'Explore our packages'}
                    </span>

                    <div className={styles.packageGrid}>
                        {localizedPackages.map((packageItem, index) => (
                            <Link
                                key={packageItem.number}
                                className={styles.packageCard}
                                data-palette={index + 1}
                                to={packageItem.href}
                            >
                                <span>{packageItem.number}</span>
                                <h2>
                                    <span>{packageItem.titleLead}</span>{' '}
                                    <span>{packageItem.titleRest}</span>
                                </h2>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
