import { createBrowserRouter } from 'react-router-dom';

import { RootLayout } from '@/components/layout/RootLayout/RootLayout';
import { packageDetails, spanishPackageDetails } from '@/content/packages';
import { serviceDetails, spanishServiceDetails } from '@/content/services';

import HomePage from '@/pages/HomePage/HomePage';
import AboutPage from '@/pages/AboutPage/AboutPage';
import ServiceDetailPage from '@/pages/ServiceDetailPage/ServiceDetailPage';
import ServicesPage from '@/pages/ServicesPage/ServicesPage';
import PackageDetailPage from '@/pages/PackageDetailPage/PackageDetailPage';
import PackagesPage from '@/pages/PackagesPage/PackagesPage';
import NotFoundPage from '@/pages/NotFoundPage/NotFoundPage';

const routerBaseName = import.meta.env.BASE_URL.replace(/\/$/, '');

export const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <RootLayout />,
            children: [
                {
                    index: true,
                    element: <HomePage />,
                },
                {
                    path: 'about',
                    element: <AboutPage />,
                },
                {
                    path: 'services',
                    element: <ServicesPage />,
                },
                {
                    path: 'services/accounting-operations',
                    element: (
                        <ServiceDetailPage
                            service={serviceDetails.accountingOperations}
                            spanishService={spanishServiceDetails.accountingOperations}
                        />
                    ),
                },
                {
                    path: 'services/compliance-services',
                    element: (
                        <ServiceDetailPage
                            service={serviceDetails.complianceServices}
                            spanishService={spanishServiceDetails.complianceServices}
                        />
                    ),
                },
                {
                    path: 'services/financial-advisory',
                    element: (
                        <ServiceDetailPage
                            service={serviceDetails.financialAdvisory}
                            spanishService={spanishServiceDetails.financialAdvisory}
                        />
                    ),
                },
                {
                    path: 'services/technology-automation',
                    element: (
                        <ServiceDetailPage
                            service={serviceDetails.technologyAutomation}
                            spanishService={spanishServiceDetails.technologyAutomation}
                        />
                    ),
                },
                {
                    path: 'packages',
                    element: <PackagesPage />,
                },
                {
                    path: 'packages/essential-accounting',
                    element: (
                        <PackageDetailPage
                            packageDetail={
                                packageDetails.essentialAccounting
                            }
                            spanishPackageDetail={
                                spanishPackageDetails.essentialAccounting
                            }
                        />
                    ),
                },
                {
                    path: 'packages/growth-finance',
                    element: (
                        <PackageDetailPage
                            packageDetail={packageDetails.growthFinance}
                            spanishPackageDetail={spanishPackageDetails.growthFinance}
                        />
                    ),
                },
                {
                    path: 'packages/strategic-cfo',
                    element: (
                        <PackageDetailPage
                            packageDetail={packageDetails.strategicCfo}
                            spanishPackageDetail={spanishPackageDetails.strategicCfo}
                        />
                    ),
                },
            ],
        },
        {
            path: '/',
            children: [
                {
                    path: '*',
                    element: <NotFoundPage />,
                },
            ],
        },
    ],
    {
        basename: routerBaseName,
    },

);
