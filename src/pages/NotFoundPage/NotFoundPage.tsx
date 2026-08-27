import { Link } from 'react-router-dom';

import { Section } from '@/components/layout/Section/Section';
import { useLanguage } from '@/i18n/LanguageContext';

import logo from '@/assets/images/logo.png';

import "./NotFoundPage.scss"
import styles from "@/sections/home/HomeHeroSection/HomeHeroSection.module.scss";

export default function NotFoundPage() {

    const { language } = useLanguage();

    return (
        <main id="main-content">
            <div className="container">
                <img src={logo} alt="" className={"logo-animation"} />
                <h1 className="title">PAGE NOT FOUND</h1>
                <p>The page you are trying to access doesnt exist, or it is not available at this time.</p>
                <Link
                    className={
                        styles.secondaryAction
                    }
                    to="/"
                >
                    {"BACK TO HOME"}
                </Link>
            </div>
        </main>
    );
}
