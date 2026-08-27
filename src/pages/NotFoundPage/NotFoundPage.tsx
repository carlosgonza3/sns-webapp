import { Link } from 'react-router-dom';

import { Section } from '@/components/layout/Section/Section';
import { useLanguage } from '@/i18n/LanguageContext';

export default function NotFoundPage() {
    const { language } = useLanguage();

    return (
        <main id="main-content">
            <Section theme="gradient">
                <p className="eyebrow">Error 404</p>

                <h1 className="displayHeading">
                    {language === 'es'
                        ? 'No se pudo encontrar esta página.'
                        : 'This page could not be found.'}
                </h1>

                <p className="lead">
                    {language === 'es'
                        ? 'Es posible que la página se haya movido o que la dirección sea incorrecta.'
                        : 'The page may have moved, or the address may be incorrect.'}
                </p>

                <Link className="textLink" to="/">
                    {language === 'es' ? 'Volver al inicio' : 'Return home'}
                </Link>
            </Section>
        </main>
    );
}
