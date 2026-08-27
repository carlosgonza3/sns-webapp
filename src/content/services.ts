export type ServiceCard = {
    title: string;
    items: readonly string[];
};

export type ServiceDetail = {
    slug: string;
    title: string;
    summary: string;
    introduction: readonly string[];
    cards: readonly ServiceCard[];
};

export const serviceDetails = {
    accountingOperations: {
        slug: 'accounting-operations',
        title: 'Accounting Operations',
        summary:
            'Manage the financial foundation of your business through bookkeeping, accounts payable and receivable, payroll administration, and month-end close support.',
        introduction: [
            'Strong financial operations begin with accurate, timely, and scalable accounting processes. Our Accounting Operations services provide businesses with the structure and visibility needed to support growth and improve decision-making.',
        ],
        cards: [
            {
                title: 'Accounts Receivable',
                items: ['Billing', 'Collections', 'Revenue Tracking'],
            },
            {
                title: 'Accounts Payable',
                items: [
                    'Vendor Management',
                    'Invoice Processing',
                    'Payment Workflows',
                ],
            },
            {
                title: 'Payroll Administration',
                items: [
                    'Payroll Processing',
                    'Employee Reporting',
                    'Compliance Support',
                ],
            },
            {
                title: 'Bookkeeping',
                items: [
                    'General ledger management',
                    'Journal entries',
                    'Month-end close',
                    'Bank reconciliations',
                ],
            },
        ],
    },
    complianceServices: {
        slug: 'compliance-services',
        title: 'Compliance Services',
        summary:
            'Maintain confidence through financial reporting, audit readiness, tax support, internal controls, and risk management.',
        introduction: [
            'As businesses grow, financial compliance becomes increasingly complex. Our Compliance Services help organizations navigate reporting requirements, strengthen internal controls, reduce risk, and maintain confidence in their financial operations. By combining compliance expertise with proactive support, we help businesses stay prepared, protected, and positioned for sustainable growth.',
        ],
        cards: [
            {
                title: 'Financial Compliance',
                items: [
                    'GAAP Reporting',
                    'Internal Controls',
                    'Audit Preparation',
                ],
            },
            {
                title: 'Tax Support',
                items: [
                    'Tax-Ready Financials',
                    'Sales Tax Support',
                    'CPA Coordination',
                ],
            },
            {
                title: 'Risk Management',
                items: [
                    'Process Documentation',
                    'Compliance Reviews',
                    'Internal Control Assessments',
                ],
            },
        ],
    },
    financialAdvisory: {
        slug: 'financial-advisory',
        title: 'Financial Advisory',
        summary:
            'Gain strategic insights through controller services, FP&A, forecasting, budgeting, KPI development, and fractional CFO leadership.',
        introduction: [
            'Financial success requires more than accurate reporting—it requires insight and planning. Our Financial Advisory services help businesses gain a deeper understanding of their financial performance and make informed decisions with confidence.',
            'From controller oversight and financial planning to executive-level CFO guidance, we provide the strategic expertise organizations need to navigate complexity, improve performance, and achieve long-term objectives.',
        ],
        cards: [
            {
                title: 'Controller Services',
                items: [
                    'Financial Oversight',
                    'Close Management',
                    'KPI Development',
                    'Internal Reporting',
                ],
            },
            {
                title: 'FP&A Services',
                items: [
                    'Budgeting',
                    'Forecasting',
                    'Scenario Planning',
                    'Performance Analytics',
                ],
            },
            {
                title: 'Fractional CFO Services',
                items: [
                    'Strategic Planning',
                    'Cash Flow Forecasting',
                    'Capital Planning',
                    'Board Reporting',
                    'Financial Leadership',
                ],
            },
        ],
    },
    technologyAutomation: {
        slug: 'technology-automation',
        title: 'Technology & Automation',
        summary:
            'Modernize finance operations through workflow optimization, ERP support, intelligent automation, and scalable financial systems.',
        introduction: [
            'Our Technology & Automation services help businesses streamline workflows, improve data accuracy, reduce administrative burdens, and create finance operations built for growth.',
            'By combining intelligent automation and process optimization, we help organizations build connected finance ecosystems that provide greater visibility, efficiency, and scalability.',
        ],
        cards: [
            {
                title: 'Finance Transformation',
                items: [
                    'ERP Implementation Support',
                    'Workflow Optimization',
                    'Process Redesign',
                ],
            },
            {
                title: 'Intelligent Automation',
                items: [
                    'Automated Reconciliations',
                    'AP Workflow Automation',
                    'KPI Dashboards',
                    'Reporting Automation',
                ],
            },
            {
                title: 'Supported Platforms',
                items: [
                    'QuickBooks',
                    'NetSuite',
                    'Sage Intacct',
                    'Xero',
                    'Microsoft Dynamics',
                    'Bill.com',
                    'Ramp',
                    'Expensify',
                ],
            },
        ],
    },
} as const satisfies Record<string, ServiceDetail>;

export const spanishServiceDetails = {
    accountingOperations: {
        slug: 'accounting-operations',
        title: 'Operaciones Contables',
        summary: 'Construye operaciones financieras más sólidas que impulsen mejores decisiones y un crecimiento sostenible.',
        introduction: [
            'Las operaciones financieras sólidas comienzan con procesos contables precisos, oportunos y escalables. Nuestros servicios de Operaciones Contables brindan la estructura y la visibilidad necesarias para respaldar el crecimiento y mejorar la toma de decisiones.',
        ],
        cards: [
            { title: 'Registro Contable', items: ['Gestión del libro mayor', 'Asientos contables', 'Cierre mensual', 'Conciliaciones bancarias'] },
            { title: 'Gestión de Cuentas por Pagar', items: ['Gestión de proveedores', 'Procesamiento de facturas', 'Flujos de aprobación y pago'] },
            { title: 'Gestión de Cuentas por Cobrar', items: ['Facturación', 'Gestión de cobros', 'Seguimiento de ingresos'] },
            { title: 'Administración de Nómina', items: ['Procesamiento de nómina', 'Reportes de empleados', 'Soporte de cumplimiento'] },
        ],
    },
    complianceServices: {
        slug: 'compliance-services',
        title: 'Servicios de Cumplimiento',
        summary: 'Protege tu empresa mediante un cumplimiento proactivo y una gestión eficaz del riesgo.',
        introduction: [
            'A medida que las empresas crecen, el cumplimiento financiero se vuelve cada vez más complejo. Nuestros Servicios de Cumplimiento ayudan a las organizaciones a cumplir con los requisitos regulatorios y de reporte, fortalecer sus controles internos, reducir riesgos y mantener la confianza en sus operaciones financieras. Al combinar experiencia en cumplimiento con un enfoque proactivo, ayudamos a las empresas a mantenerse preparadas, protegidas y posicionadas para un crecimiento sostenible.',
        ],
        cards: [
            { title: 'Cumplimiento Financiero', items: ['Reportes bajo normas GAAP', 'Controles internos', 'Preparación para auditorías'] },
            { title: 'Soporte Fiscal', items: ['Estados financieros listos para impuestos', 'Soporte en impuestos sobre ventas', 'Coordinación con CPA'] },
            { title: 'Gestión de Riesgos', items: ['Documentación de procesos', 'Revisiones de cumplimiento', 'Evaluaciones de controles internos'] },
        ],
    },
    financialAdvisory: {
        slug: 'financial-advisory',
        title: 'Asesoría Financiera',
        summary: 'Orientación financiera estratégica para tomar mejores decisiones, fortalecer el desempeño e impulsar el crecimiento a largo plazo.',
        introduction: [
            'El éxito financiero requiere mucho más que reportes precisos; requiere visión estratégica y planificación.Nuestros servicios de Asesoría Financiera ayudan a las empresas a comprender mejor su desempeño financiero y a tomar decisiones informadas.',
            'Desde supervisión de control financiero y planeación financiera hasta acompañamiento ejecutivo como CFO externo, brindamos la experiencia que las organizaciones necesitan para afrontar la complejidad, mejorar su desempeño y alcanzar sus objetivos a largo plazo.',
        ],
        cards: [
            { title: 'Servicios de Controller', items: ['Supervisión financiera', 'Gestión del cierre contable', 'Desarrollo de KPI', 'Reportes internos'] },
            { title: 'Servicios FP&A (Planeación y Análisis Financiero)', items: ['Presupuestos', 'Proyecciones financieras', 'Planeación de escenarios', 'Análisis de desempeño'] },
            { title: 'Servicios de CFO Fraccional', items: ['Planeación estratégica', 'Proyección de flujo de caja', 'Planeación de capital', 'Reportes para Junta Directiva', 'Liderazgo financiero'] },
        ],
    },
    technologyAutomation: {
        slug: 'technology-automation',
        title: 'Tecnología y Automatización',
        summary: 'Sistemas inteligentes y automatización para crear operaciones financieras más eficientes.',
        introduction: [
            'Nuestros servicios de Tecnología y Automatización ayudan a las empresas a optimizar flujos de trabajo, mejorar la precisión de los datos, reducir las cargas administrativas y construir operaciones financieras preparadas para crecer.',
            'Nuestro objetivo es ayudar a las organizaciones a desarrollar ecosistemas financieros que ofrecen mayor visibilidad, eficiencia y escalabilidad.',
        ],
        cards: [
            { title: 'Transformación Financiera', items: ['Soporte en implementación de ERP', 'Optimización de flujos de trabajo', 'Rediseño de procesos'] },
            { title: 'Automatización Inteligente', items: ['Conciliaciones automatizadas', 'Automatización de cuentas por pagar', 'Paneles de indicadores (KPI)', 'Automatización de reportes'] },
            { title: 'Plataformas Compatibles', items: ['QuickBooks', 'NetSuite', 'Sage Intacct', 'Xero', 'Microsoft Dynamics', 'Bill.com', 'Ramp', 'Expensify'] },
        ],
    },
} as const satisfies Record<string, ServiceDetail>;
