import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';

import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Pause,
    Play,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { Section } from '@/components/layout/Section/Section';
import type { ServiceDetail } from '@/content/services';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './ServiceDetailPage.module.scss';

type ServiceDetailPageProps = {
    service: ServiceDetail;
    spanishService: ServiceDetail;
};

const MOBILE_CAROUSEL_QUERY = '(max-width: 44rem)';
const CAROUSEL_AUTOPLAY_DELAY = 4_500;

export default function ServiceDetailPage({
    service,
    spanishService,
}: ServiceDetailPageProps) {
    const { language } = useLanguage();
    const localizedService = language === 'es' ? spanishService : service;
    const [selectedCard, setSelectedCard] = useState(
        Math.min(1, localizedService.cards.length - 1),
    );
    const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
    const cardStageRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const scrollIdleTimeoutRef = useRef<number | null>(null);
    const programmaticScrollTimeoutRef = useRef<number | null>(null);
    const isProgrammaticScrollRef = useRef(false);
    const isUserCarouselInteractionRef = useRef(false);

    useEffect(() => {
        const cardStage = cardStageRef.current;
        const selectedCardElement = cardRefs.current[selectedCard];
        const mobileCarouselQuery = window.matchMedia(MOBILE_CAROUSEL_QUERY);

        if (
            !cardStage ||
            !selectedCardElement ||
            !mobileCarouselQuery.matches
        ) {
            return;
        }

        const frameId = window.requestAnimationFrame(() => {
            if (scrollIdleTimeoutRef.current !== null) {
                window.clearTimeout(scrollIdleTimeoutRef.current);
                scrollIdleTimeoutRef.current = null;
            }

            if (programmaticScrollTimeoutRef.current !== null) {
                window.clearTimeout(programmaticScrollTimeoutRef.current);
            }

            const prefersReducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)',
            ).matches;
            const targetLeft =
                selectedCardElement.offsetLeft -
                (cardStage.clientWidth - selectedCardElement.offsetWidth) / 2;

            isProgrammaticScrollRef.current = true;
            isUserCarouselInteractionRef.current = false;
            cardStage.scrollTo({
                left: targetLeft,
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });

            programmaticScrollTimeoutRef.current = window.setTimeout(
                () => {
                    isProgrammaticScrollRef.current = false;
                    programmaticScrollTimeoutRef.current = null;
                },
                prefersReducedMotion ? 0 : 700,
            );
        });

        return () => {
            window.cancelAnimationFrame(frameId);
        };
    }, [language, selectedCard]);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (
            isAutoplayPaused ||
            prefersReducedMotion ||
            localizedService.cards.length < 2
        ) {
            return;
        }

        let autoplayTimeout: number | null = null;

        const scheduleNextCard = () => {
            if (document.hidden) {
                return;
            }

            autoplayTimeout = window.setTimeout(() => {
                setSelectedCard(
                    (currentCard) =>
                        (currentCard + 1) % localizedService.cards.length,
                );
            }, CAROUSEL_AUTOPLAY_DELAY);
        };

        const handleVisibilityChange = () => {
            if (autoplayTimeout !== null) {
                window.clearTimeout(autoplayTimeout);
                autoplayTimeout = null;
            }

            scheduleNextCard();
        };

        scheduleNextCard();
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            if (autoplayTimeout !== null) {
                window.clearTimeout(autoplayTimeout);
            }

            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange,
            );
        };
    }, [
        isAutoplayPaused,
        selectedCard,
        localizedService.cards.length,
    ]);

    useEffect(() => {
        return () => {
            if (scrollIdleTimeoutRef.current !== null) {
                window.clearTimeout(scrollIdleTimeoutRef.current);
            }

            if (programmaticScrollTimeoutRef.current !== null) {
                window.clearTimeout(programmaticScrollTimeoutRef.current);
            }
        };
    }, []);

    useLayoutEffect(() => {
        const cardStage = cardStageRef.current;
        const mobileCarouselQuery = window.matchMedia(MOBILE_CAROUSEL_QUERY);

        if (!cardStage) {
            return;
        }

        let isDisposed = false;

        const updateCarouselHeight = () => {
            if (isDisposed) {
                return;
            }

            if (!mobileCarouselQuery.matches) {
                cardStage.style.removeProperty('height');
                return;
            }

            const rootFontSize =
                Number.parseFloat(
                    window.getComputedStyle(document.documentElement).fontSize,
                ) || 16;
            const cardStageStyle = window.getComputedStyle(cardStage);
            const stageVerticalPadding =
                Number.parseFloat(cardStageStyle.paddingTop) +
                Number.parseFloat(cardStageStyle.paddingBottom);
            const activeCardOffset = rootFontSize * 1.5;

            const expandedCardHeights = cardRefs.current
                .slice(0, localizedService.cards.length)
                .map((card) => {
                    if (!card) {
                        return 0;
                    }

                    const cardStyle = window.getComputedStyle(card);
                    const heading = card.querySelector('h2');
                    const details = card.querySelector('ul');

                    return (
                        Number.parseFloat(cardStyle.paddingTop) +
                        Number.parseFloat(cardStyle.paddingBottom) +
                        (heading?.scrollHeight ?? 0) +
                        (details?.scrollHeight ?? 0) +
                        rootFontSize * 1.75
                    );
                });

            const tallestExpandedCard = Math.max(...expandedCardHeights, 0);

            cardStage.style.height = `${Math.ceil(
                tallestExpandedCard + stageVerticalPadding + activeCardOffset,
            )}px`;
        };

        updateCarouselHeight();
        window.addEventListener('resize', updateCarouselHeight);
        mobileCarouselQuery.addEventListener('change', updateCarouselHeight);

        document.fonts.ready.then(updateCarouselHeight);

        return () => {
            isDisposed = true;
            cardStage.style.removeProperty('height');
            window.removeEventListener('resize', updateCarouselHeight);
            mobileCarouselQuery.removeEventListener(
                'change',
                updateCarouselHeight,
            );
        };
    }, [language, localizedService.cards.length]);

    const handleCarouselScroll = () => {
        if (
            !window.matchMedia(MOBILE_CAROUSEL_QUERY).matches ||
            isProgrammaticScrollRef.current ||
            !isUserCarouselInteractionRef.current
        ) {
            return;
        }

        if (scrollIdleTimeoutRef.current !== null) {
            window.clearTimeout(scrollIdleTimeoutRef.current);
        }

        scrollIdleTimeoutRef.current = window.setTimeout(() => {
            const cardStage = cardStageRef.current;

            if (!cardStage) {
                return;
            }

            const carouselCenter =
                cardStage.scrollLeft + cardStage.clientWidth / 2;
            let closestCard = selectedCard;
            let closestDistance = Number.POSITIVE_INFINITY;

            cardRefs.current.forEach((card, index) => {
                if (!card) {
                    return;
                }

                const cardCenter = card.offsetLeft + card.offsetWidth / 2;
                const distance = Math.abs(cardCenter - carouselCenter);

                if (distance < closestDistance) {
                    closestCard = index;
                    closestDistance = distance;
                }
            });

            setSelectedCard(closestCard);
            isUserCarouselInteractionRef.current = false;
            scrollIdleTimeoutRef.current = null;
        }, 120);
    };

    return (
        <main id="main-content">
            <Section
                className={styles.section}
                contentClassName={styles.sectionContent}
                contained={false}
                fullHeight
            >
                <div className={styles.detailPanel}>
                    <div className={styles.introduction}>
                        <div className={styles.headingBlock}>
                            <span aria-hidden="true" />
                            <h1>{localizedService.title}</h1>
                        </div>

                        <div className={styles.copy}>
                            {localizedService.introduction.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}

                            <Link
                                className={styles.backButton}
                                to="/services"
                            >
                                <ArrowLeft aria-hidden="true" />
                                <span>{language === 'es' ? 'Volver' : 'Back'}</span>
                            </Link>
                        </div>
                    </div>

                    <div
                        ref={cardStageRef}
                        className={styles.cardStage}
                        aria-label={
                            language === 'es'
                                ? `Capacidades de ${localizedService.title}`
                                : `${service.title} capabilities`
                        }
                        aria-roledescription={language === 'es' ? 'carrusel' : 'carousel'}
                        onPointerDown={() => {
                            isUserCarouselInteractionRef.current = true;
                        }}
                        onScroll={handleCarouselScroll}
                        onWheel={() => {
                            isUserCarouselInteractionRef.current = true;
                        }}
                    >
                        {localizedService.cards.map((card, index) => (
                            <button
                                ref={(element) => {
                                    cardRefs.current[index] = element;
                                }}
                                key={card.title}
                                className={styles.serviceCard}
                                type="button"
                                data-palette={(index % 4) + 1}
                                aria-pressed={selectedCard === index}
                                onClick={() => setSelectedCard(index)}
                            >
                                <h2>{card.title}</h2>
                                <ul
                                    aria-hidden={selectedCard !== index}
                                    data-visible={selectedCard === index}
                                >
                                    {card.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </button>
                        ))}
                    </div>

                    <div
                        className={styles.carouselControls}
                        aria-label={
                            language === 'es'
                                ? 'Controles del carrusel de capacidades del servicio'
                                : 'Service capability carousel controls'
                        }
                    >
                        <button
                            type="button"
                            aria-label={language === 'es' ? 'Capacidad anterior' : 'Previous capability'}
                            disabled={selectedCard === 0}
                            onClick={() => {
                                setSelectedCard((currentCard) =>
                                    Math.max(0, currentCard - 1),
                                );
                            }}
                        >
                            <ChevronLeft aria-hidden="true" />
                        </button>

                        <span aria-live="polite">
                            {selectedCard + 1} / {localizedService.cards.length}
                        </span>

                        <button
                            type="button"
                            aria-label={language === 'es' ? 'Siguiente capacidad' : 'Next capability'}
                            disabled={selectedCard === localizedService.cards.length - 1}
                            onClick={() => {
                                setSelectedCard((currentCard) =>
                                    Math.min(
                                        localizedService.cards.length - 1,
                                        currentCard + 1,
                                    ),
                                );
                            }}
                        >
                            <ChevronRight aria-hidden="true" />
                        </button>

                        <button
                            type="button"
                            aria-label={
                                isAutoplayPaused
                                    ? language === 'es'
                                        ? 'Reproducir carrusel automático'
                                        : 'Play automatic carousel'
                                    : language === 'es'
                                        ? 'Pausar carrusel automático'
                                        : 'Pause automatic carousel'
                            }
                            aria-pressed={isAutoplayPaused}
                            onClick={() => {
                                setIsAutoplayPaused((isPaused) => !isPaused);
                            }}
                        >
                            {isAutoplayPaused ? (
                                <Play aria-hidden="true" />
                            ) : (
                                <Pause aria-hidden="true" />
                            )}
                        </button>
                    </div>

                    <div
                        className={styles.indicators}
                        aria-hidden="true"
                    >
                        {localizedService.cards.map((card, index) => (
                            <span
                                key={card.title}
                                data-active={selectedCard === index}
                            />
                        ))}
                    </div>

                    <button
                        className={styles.desktopAutoplayToggle}
                        type="button"
                        aria-label={
                            isAutoplayPaused
                                ? language === 'es'
                                    ? 'Reproducir tarjetas automáticamente'
                                    : 'Play automatic cards'
                                : language === 'es'
                                    ? 'Pausar tarjetas automáticas'
                                    : 'Pause automatic cards'
                        }
                        aria-pressed={isAutoplayPaused}
                        onClick={() => {
                            setIsAutoplayPaused((isPaused) => !isPaused);
                        }}
                    >
                        {isAutoplayPaused ? (
                            <Play aria-hidden="true" />
                        ) : (
                            <Pause aria-hidden="true" />
                        )}
                        <span>
                            {language === 'es'
                                ? `${isAutoplayPaused ? 'Reproducir' : 'Pausar'} tarjetas`
                                : `${isAutoplayPaused ? 'Play' : 'Pause'} cards`}
                        </span>
                    </button>
                </div>
            </Section>
        </main>
    );
}
