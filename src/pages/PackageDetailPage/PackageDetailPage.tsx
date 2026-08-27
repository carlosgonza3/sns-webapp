import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Section } from '@/components/layout/Section/Section';
import type { PackageDetail } from '@/content/packages';
import { useLanguage } from '@/i18n/LanguageContext';

import styles from './PackageDetailPage.module.scss';

type PackageDetailPageProps = {
    packageDetail: PackageDetail;
    spanishPackageDetail: PackageDetail;
};

export default function PackageDetailPage({
    packageDetail,
    spanishPackageDetail,
}: PackageDetailPageProps) {
    const { language } = useLanguage();
    const localizedPackage = language === 'es'
        ? spanishPackageDetail
        : packageDetail;
    return (
        <main id="main-content">
            <Section
                className={styles.section}
                contentClassName={styles.sectionContent}
                contained={false}
                fullHeight
            >
                <div className={styles.detailPanel}>
                    <article
                        className={styles.packageCard}
                        data-palette={localizedPackage.palette}
                    >
                        <header>
                            <span>{localizedPackage.number}</span>
                            <h1>{localizedPackage.title}</h1>
                        </header>

                        <div className={styles.packageCopy}>
                            <p>{localizedPackage.tagline}</p>
                            <p>{localizedPackage.description}</p>
                        </div>

                        <div className={styles.included}>
                            <h2>
                                {language === 'es'
                                    ? 'Incluye:'
                                    : <>What&apos;s Included:</>}
                            </h2>
                            <ul>
                                {localizedPackage.included.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </article>

                    <aside className={styles.idealFor}>
                        <span aria-hidden="true" />
                        <h2>{language === 'es' ? 'Ideal para:' : 'Ideal for:'}</h2>
                        <ul>
                            {localizedPackage.idealFor.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>

                        <div className={styles.actions}>
                            <Link
                                className={styles.consultationButton}
                                to="/#contact"
                            >
                                <span>
                                    {language === 'es'
                                        ? 'Agenda una consulta'
                                        : 'Book a consultation'}
                                </span>
                                <ArrowRight aria-hidden="true" />
                            </Link>

                            <Link
                                className={styles.backButton}
                                to="/packages"
                            >
                                {language === 'es' ? 'Volver' : 'Back'}
                            </Link>
                        </div>
                    </aside>
                </div>
            </Section>
        </main>
    );
}
