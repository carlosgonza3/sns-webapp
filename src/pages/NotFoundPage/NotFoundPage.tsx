import { Link } from 'react-router-dom';

import { useLanguage } from '@/i18n/LanguageContext';

import logo from '@/assets/images/logo.png';

import "./NotFoundPage.scss"
import styles from "@/sections/home/HomeHeroSection/HomeHeroSection.module.scss";

export default function NotFoundPage() {

    const { language } = useLanguage();

    const contents = language === 'en'
        ? {
            title: "PAGE NOT FOUND",
            description: "The page you are trying to access doesnt exist, or it is not available at this time.",
            cta: "BACK TO HOME"
        } :
        {
            title: "PAGINA NO EXISTE",
            description: "La página a la que intentas acceder no existe, se ha movido o no está disponible temporalmente.",
            cta: "REGRESAR A INICIO"
        }

    return (
        <main id="main-content">
            <div className="container">
                <img src={logo} alt="" className={"logo-animation"} />
                <h1 className="title">{contents.title}</h1>
                <p>{contents.description}</p>
                <Link
                    className={
                        styles.secondaryAction
                    }
                    to="/"
                >
                    {contents.cta}
                </Link>
            </div>
        </main>
    );
}
