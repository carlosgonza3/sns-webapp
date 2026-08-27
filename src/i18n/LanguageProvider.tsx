import {
    type ReactNode,
    useEffect,
    useMemo,
    useState,
} from 'react';

import {
    type Language,
    LanguageContext,
} from './LanguageContext';

const LANGUAGE_STORAGE_KEY = 'sns-language';

function getInitialLanguage(): Language {
    if (typeof window === 'undefined') {
        return 'en';
    }

    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'es'
        ? 'es'
        : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>(getInitialLanguage);

    useEffect(() => {
        document.documentElement.lang = language;
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    }, [language]);

    const value = useMemo(
        () => ({ language, setLanguage }),
        [language],
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}
