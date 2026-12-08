import { Fragment, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

import { Section } from '@/components/layout/Section/Section';
import { packageDetails, spanishPackageDetails } from '@/content/packages';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './PackagesHeroSection.module.scss';

gsap.registerPlugin(useGSAP, Flip);

const accessibleRoles = [
    'Staff Accountant',
    'Senior Accountant',
    'Controller',
    'FP&A Analyst',
    'Process Automation Specialist',
    'Fractional CFO',
] as const;

const packages = [
    { ...packageDetails.essentialAccounting, titleLead: 'Essential', titleRest: 'Accounting' },
    { ...packageDetails.growthFinance, titleLead: 'Growth', titleRest: 'Finance' },
    { ...packageDetails.strategicCfo, titleLead: 'Strategic', titleRest: 'CFO Package' },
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
    { ...spanishPackageDetails.essentialAccounting, titleLead: 'Contabilidad', titleRest: 'Esencial' },
    { ...spanishPackageDetails.growthFinance, titleLead: 'Finanzas para el', titleRest: 'Crecimiento' },
    { ...spanishPackageDetails.strategicCfo, titleLead: 'Paquete Estratégico', titleRest: 'de CFO' },
] as const;

export function PackagesHeroSection() {
    const { language } = useLanguage();
    const prefersReducedMotion = usePrefersReducedMotion();
    const [activePackage, setActivePackage] = useState<number | null>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<Array<HTMLElement | null>>([]);
    const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const isAnimatingRef = useRef(false);
    const localizedRoles = language === 'es' ? spanishRoles : accessibleRoles;
    const localizedPackages = language === 'es' ? spanishPackages : packages;

    const { contextSafe } = useGSAP({ scope: panelRef });

    const animatePackageDetails = (card: HTMLElement, index: number) => {
        const content = card.querySelector(`.${styles.expandedContent}`);
        const contentItems = card.querySelectorAll(
            `.${styles.revealContent} > *`,
        );
        const idealForPanel = card.parentElement?.querySelector(
            `.${styles.idealForPanel}`,
        );

        gsap.timeline({ delay: 0.12 })
            .fromTo(
                content,
                {
                    autoAlpha: 0,
                    clipPath: 'inset(100% 0 0 0 round 1rem)',
                    y: 24,
                },
                {
                    autoAlpha: 1,
                    clipPath: 'inset(0% 0 0 0 round 1rem)',
                    y: 0,
                    duration: 0.48,
                    ease: 'power3.out',
                },
            )
            .fromTo(
                contentItems,
                { autoAlpha: 0, y: 14 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.36,
                    stagger: 0.035,
                    ease: 'power2.out',
                },
                '-=0.3',
            );

        if (idealForPanel) {
            gsap.fromTo(
                idealForPanel,
                { autoAlpha: 0, x: index === 2 ? -22 : 22 },
                {
                    autoAlpha: 1,
                    x: 0,
                    duration: 0.42,
                    delay: 0.18,
                    ease: 'power2.out',
                },
            );
        }
    };

    // eslint-disable-next-line react-hooks/refs
    const openPackage = contextSafe((index: number) => {
        const card = cardRefs.current[index];
        const cards = cardRefs.current.filter(
            (item): item is HTMLElement => item !== null,
        );

        if (!card || activePackage !== null || isAnimatingRef.current) {
            return;
        }

        isAnimatingRef.current = true;
        const flipState = Flip.getState(cards, {
            props: 'borderRadius,opacity',
        });
        flushSync(() => setActivePackage(index));

        if (prefersReducedMotion) {
            isAnimatingRef.current = false;
            return;
        }

        Flip.from(flipState, {
            targets: cards,
            duration: 0.82,
            ease: 'power3.inOut',
            scale: true,
            absolute: false,
            nested: true,
            prune: true,
            onComplete: () => {
                isAnimatingRef.current = false;
            },
        });

        animatePackageDetails(card, index);
    });

    // eslint-disable-next-line react-hooks/refs
    const switchPackage = contextSafe((nextIndex: number) => {
        if (
            activePackage === null ||
            activePackage === nextIndex ||
            isAnimatingRef.current
        ) {
            return;
        }

        const currentCard = cardRefs.current[activePackage];
        const nextCard = cardRefs.current[nextIndex];
        const cards = cardRefs.current.filter(
            (item): item is HTMLElement => item !== null,
        );

        if (!currentCard || !nextCard) {
            return;
        }

        isAnimatingRef.current = true;
        const currentContent = currentCard.querySelector(
            `.${styles.expandedContent}`,
        );
        const currentIdealFor = currentCard.parentElement?.querySelector(
            `.${styles.idealForPanel}`,
        );

        const performSwitch = () => {
            const flipState = Flip.getState(cards, {
                props: 'borderRadius,opacity',
            });
            flushSync(() => setActivePackage(nextIndex));

            if (prefersReducedMotion) {
                isAnimatingRef.current = false;
                return;
            }

            Flip.from(flipState, {
                targets: cards,
                duration: 0.68,
                ease: 'power3.inOut',
                scale: true,
                absolute: false,
                nested: true,
                prune: true,
                onComplete: () => {
                    isAnimatingRef.current = false;
                },
            });
            animatePackageDetails(nextCard, nextIndex);
        };

        if (prefersReducedMotion) {
            performSwitch();
            return;
        }

        gsap.to([currentContent, currentIdealFor], {
            autoAlpha: 0,
            y: 10,
            duration: 0.16,
            ease: 'power1.in',
            onComplete: performSwitch,
        });
    });

    // eslint-disable-next-line react-hooks/refs
    const closePackage = contextSafe(() => {
        if (activePackage === null) {
            return;
        }

        const index = activePackage;
        const card = cardRefs.current[index];
        const cards = cardRefs.current.filter(
            (item): item is HTMLElement => item !== null,
        );

        if (!card || isAnimatingRef.current) {
            return;
        }

        isAnimatingRef.current = true;

        if (prefersReducedMotion) {
            flushSync(() => setActivePackage(null));
            isAnimatingRef.current = false;
            triggerRefs.current[index]?.focus({ preventScroll: true });
            return;
        }

        const finishClose = () => {
            const isMobileCollapse = window.matchMedia('(max-width: 44rem)').matches;

            if (isMobileCollapse) {
                gsap.set(cards, { transition: 'none' });
            }

            const flipState = Flip.getState(cards, {
                props: 'borderRadius,opacity',
            });
            flushSync(() => setActivePackage(null));

            const completeClose = () => {
                if (isMobileCollapse) {
                    gsap.set(cards, { clearProps: 'transition' });
                }

                isAnimatingRef.current = false;
                triggerRefs.current[index]?.focus({ preventScroll: true });
            };

            Flip.from(flipState, {
                targets: cards,
                duration: 0.46,
                ease: 'power2.inOut',
                scale: true,
                absolute: false,
                nested: false,
                prune: true,
                onComplete: completeClose,
                onInterrupt: completeClose,
            });
        };

        const content = card.querySelector(`.${styles.expandedContent}`);
        const idealForPanel = panelRef.current?.querySelector(
            `.${styles.idealForPanel}`,
        );

        if (!content) {
            finishClose();
            return;
        }

        const closeTimeline = gsap.timeline({ onComplete: finishClose });

        closeTimeline.to(content, {
            autoAlpha: 0,
            y: 8,
            duration: 0.1,
            ease: 'power1.in',
        }, 0);

        if (idealForPanel) {
            closeTimeline.to(idealForPanel, {
                autoAlpha: 0,
                duration: 0.1,
                ease: 'power1.in',
            }, 0);
        }
    });

    useEffect(() => {
        if (activePackage === null) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closePackage();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activePackage, closePackage]);

    return (
        <Section
            id="packages-overview"
            className={styles.section}
            contentClassName={styles.sectionContent}
            contained={false}
            fullHeight
        >
            <div
                ref={panelRef}
                className={styles.packagesPanel}
                data-package-open={activePackage !== null ? 'true' : 'false'}
            >
                <div className={styles.gradientOrb} aria-hidden="true" />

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
                    <div className={styles.packageLead}>
                        <p>
                            {language === 'es'
                                ? 'Todos trabajando en conjunto mediante una única alianza estratégica.'
                                : 'All working together through a single strategic partnership.'}
                        </p>
                        <span className={styles.mobileExplore}>
                            {language === 'es' ? 'Opciones' : 'Explore our packages'}
                        </span>
                    </div>

                    <div
                        className={styles.packageGrid}
                        data-active-index={activePackage ?? undefined}
                    >
                        {localizedPackages.map((packageItem, index) => {
                            const isActive = activePackage === index;

                            return (
                                <Fragment key={packageItem.number}>
                                <article
                                    ref={(element) => {
                                        cardRefs.current[index] = element;
                                    }}
                                    className={styles.packageCard}
                                    data-palette={packageItem.palette}
                                    data-card-index={index}
                                    data-expanded={isActive ? 'true' : 'false'}
                                    role={isActive ? 'region' : undefined}
                                    aria-label={isActive ? packageItem.title : undefined}
                                >
                                    <button
                                        ref={(element) => {
                                            triggerRefs.current[index] = element;
                                        }}
                                        className={styles.cardTrigger}
                                        type="button"
                                        aria-expanded={isActive}
                                        aria-label={`${packageItem.title}. ${isActive ? (language === 'es' ? 'Cerrar detalles' : 'Close details') : (language === 'es' ? 'Abrir detalles' : 'Open details')}`}
                                        onClick={() => {
                                            if (isActive) {
                                                closePackage();
                                            } else if (activePackage === null) {
                                                openPackage(index);
                                            } else {
                                                switchPackage(index);
                                            }
                                        }}
                                    >
                                        <span>{packageItem.number}</span>
                                        <h2>
                                            <span>{packageItem.titleLead}</span>{' '}
                                            <span>{packageItem.titleRest}</span>
                                        </h2>
                                        <span className={styles.openHint} aria-hidden="true">
                                            {language === 'es' ? 'Abrir' : 'Open'}
                                            <ArrowUpRight />
                                        </span>
                                    </button>

                                    <div className={styles.expandedContent} aria-hidden={!isActive}>
                                        <div className={styles.revealContent}>
                                            <div className={styles.packageCopy}>
                                                <p className={styles.tagline}>{packageItem.tagline}</p>
                                                <p>{packageItem.description}</p>
                                            </div>

                                            <div className={styles.included}>
                                                <h3>
                                                    {language === 'es' ? 'Incluye:' : <>What&apos;s Included:</>}
                                                </h3>
                                                <ul>
                                                    {packageItem.included.map((item) => (
                                                        <li key={item}>{item}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className={styles.idealForCompact}>
                                                <span aria-hidden="true" />
                                                <h3>{language === 'es' ? 'Ideal para:' : 'Ideal for:'}</h3>
                                                <ul>
                                                    {packageItem.idealFor.map((item) => (
                                                        <li key={item}>{item}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className={styles.revealActions}>
                                                <Link
                                                    className={`${styles.detailLink} ${styles.desktopDetailLink}`}
                                                    to={`/packages/${packageItem.slug}`}
                                                    tabIndex={isActive ? 0 : -1}
                                                >
                                                    {language === 'es' ? 'Ver paquete' : 'View package'}
                                                    <ArrowUpRight />
                                                </Link>
                                                <Link
                                                    className={`${styles.detailLink} ${styles.mobileConsultation}`}
                                                    to="/#contact"
                                                    tabIndex={isActive ? 0 : -1}
                                                >
                                                    {language === 'es' ? 'Agenda una consulta' : 'Book a consultation'}
                                                    <ArrowRight />
                                                </Link>
                                                <button
                                                    className={styles.backButton}
                                                    type="button"
                                                    tabIndex={isActive ? 0 : -1}
                                                    onClick={closePackage}
                                                >
                                                    {language === 'es' ? 'Volver' : 'Back'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                                {isActive ? (
                                    <aside
                                        className={styles.idealForPanel}
                                        data-side={index === 2 ? 'left' : 'right'}
                                    >
                                        <span aria-hidden="true" />
                                        <h3>{language === 'es' ? 'Ideal para:' : 'Ideal for:'}</h3>
                                        <ul>
                                            {packageItem.idealFor.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    </aside>
                                ) : null}
                                </Fragment>
                            );
                        })}
                    </div>
                </div>
            </div>
        </Section>
    );
}
