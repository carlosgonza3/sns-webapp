import {
    useEffect,
    useRef,
    useState,
} from 'react';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

import logo from '@/assets/images/logo.svg';
import { Section } from '@/components/layout/Section/Section';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './HomeHeroSection.module.scss';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const DESKTOP_HERO_QUERY = '(min-width: 56.01rem)';

export function HomeHeroSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const sourceLogoRef = useRef<HTMLImageElement>(null);

    const prefersReducedMotion = usePrefersReducedMotion();
    const { language } = useLanguage();
    const copy = language === 'es'
        ? {
            eyebrow: 'Tu socio estratégico en finanzas',
            heading: [
                'Socio Estratégico en',
                'Operaciones Financieras',
                'y Asesoría',
            ],
            description:
                'Brindamos la infraestructura financiera, los reportes y la asesoría ejecutiva que las empresas necesitan, sin el costo ni la complejidad de construir un departamento financiero interno.',
            action: 'Más',
        }
        : {
            eyebrow: 'Your strategic finance partner',
            heading: [
                'Technology-Enabled',
                'Finance Operations',
                '& Advisory Partner',
            ],
            description:
                'We deliver the financial infrastructure, reporting, and executive-level guidance companies need without the cost and complexity of building an internal finance department.',
            action: 'Learn more',
        };
    const [isDesktopHero, setIsDesktopHero] = useState(() =>
        window.matchMedia(DESKTOP_HERO_QUERY).matches,
    );

    useEffect(() => {
        const desktopQuery = window.matchMedia(
            DESKTOP_HERO_QUERY,
        );
        let refreshFrameId = 0;

        const handleBreakpointChange = () => {
            setIsDesktopHero(desktopQuery.matches);

            window.cancelAnimationFrame(refreshFrameId);
            refreshFrameId = window.requestAnimationFrame(() => {
                ScrollTrigger.refresh();
            });
        };

        desktopQuery.addEventListener(
            'change',
            handleBreakpointChange,
        );

        return () => {
            window.cancelAnimationFrame(refreshFrameId);

            desktopQuery.removeEventListener(
                'change',
                handleBreakpointChange,
            );
        };
    }, []);

    useGSAP(
        () => {
            const sourceLogo = sourceLogoRef.current;

            const headerLogo =
                document.querySelector<HTMLImageElement>(
                    '[data-header-logo]',
                );

            const headerTarget =
                document.querySelector<HTMLElement>(
                    '[data-header-logo-target]',
                );

            if (
                !sourceLogo ||
                !headerLogo ||
                !headerTarget
            ) {
                return;
            }

            if (!isDesktopHero) {
                gsap.set(headerLogo, {
                    clearProps:
                        'opacity,visibility,transform',
                });

                ScrollTrigger.refresh();

                return;
            }

            gsap.set(headerLogo, {
                autoAlpha: 0,
                scale: 0.96,
                transformOrigin: 'center',
            });

            const setHeaderLogoVisibility = (
                isVisible: boolean,
                animate = true,
            ) => {
                const duration =
                    animate && !prefersReducedMotion
                        ? isVisible
                            ? 0.35
                            : 0.22
                        : 0;

                gsap.to(headerLogo, {
                    autoAlpha: isVisible ? 1 : 0,
                    scale: isVisible ? 1 : 0.96,
                    duration,
                    ease: 'power2.out',
                    overwrite: 'auto',
                });
            };

            const scrollTrigger = ScrollTrigger.create({
                trigger: sourceLogo,
                start: () =>
                    sourceLogo.getBoundingClientRect().bottom +
                    window.scrollY -
                    headerTarget.offsetHeight,
                end: 'max',
                invalidateOnRefresh: true,
                onEnter: () => {
                    setHeaderLogoVisibility(true);
                },
                onLeaveBack: () => {
                    setHeaderLogoVisibility(false);
                },
                onRefresh: (trigger) => {
                    setHeaderLogoVisibility(
                        trigger.progress > 0,
                        false,
                    );
                },
            });

            return () => {
                scrollTrigger?.kill();

                gsap.set(headerLogo, {
                    clearProps:
                        'opacity,visibility,transform',
                });
            };
        },
        {
            scope: sectionRef,
            dependencies: [prefersReducedMotion, isDesktopHero],
            revertOnUpdate: true,
        },
    );

    return (
        <Section
            id="home"
            className={styles.section}
            contentClassName={styles.sectionContent}
            contained={false}
            fullHeight
        >
            <div
                ref={sectionRef}
                className={styles.heroPanel}
            >
                <div
                    className={styles.gradientLayer}
                    aria-hidden="true"
                >
                    <span
                        className={
                            styles.gradientOrbPrimary
                        }
                    />

                    <span
                        className={
                            styles.gradientOrbSecondary
                        }
                    />

                    <span
                        className={
                            styles.gradientOrbAccent
                        }
                    />
                </div>

                <div className={styles.heroGrid}>
                    <div
                        className={styles.logoColumn}
                        data-snap-reveal
                    >
                        <img
                            ref={sourceLogoRef}
                            className={styles.heroLogo}
                            src={logo}
                            alt=""
                            aria-hidden="true"
                            data-hero-logo
                        />
                    </div>

                    <div className={styles.contentColumn}>
                        <div
                            className={styles.eyebrow}
                            data-snap-reveal
                        >
                            <span
                                className={styles.eyebrowLine}
                            />

                            <span>
                                {copy.eyebrow}
                            </span>
                        </div>

                        <h1
                            className={styles.heading}
                            data-snap-reveal
                        >
                            <span>
                                {copy.heading[0]}
                            </span>

                            <span>
                                {copy.heading[1]}
                            </span>

                            <span
                                className={
                                    styles.headingAccent
                                }
                            >
                                {copy.heading[2]}
                            </span>
                        </h1>

                        <p
                            className={styles.description}
                            data-snap-reveal
                        >
                            {copy.description}
                        </p>

                        <div
                            className={styles.actions}
                            data-snap-reveal
                        >
                            <Link
                                className={
                                    styles.secondaryAction
                                }
                                to="/#operations"
                            >
                                {copy.action}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
