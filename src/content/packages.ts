export type PackageDetail = {
    slug: string;
    number: string;
    title: string;
    tagline: string;
    description: string;
    included: readonly string[];
    idealFor: readonly string[];
    palette: 1 | 2 | 3;
};

export const packageDetails = {
    essentialAccounting: {
        slug: 'essential-accounting',
        number: '01',
        title: 'Essential Accounting',
        tagline: 'Build a Strong Financial Foundation',
        description:
            'Designed for businesses seeking reliable accounting support, financial accuracy, and greater operational visibility.',
        included: [
            'Bookkeeping',
            'Bank Reconciliations',
            'Month-End Close',
            'Financial Statements',
            'Monthly Reporting Package',
        ],
        idealFor: [
            'Small Businesses',
            'Early-Stage Companies',
            'Organizations seeking foundational accounting support',
        ],
        palette: 1,
    },
    growthFinance: {
        slug: 'growth-finance',
        number: '02',
        title: 'Growth Finance',
        tagline: 'Scale With Confidence',
        description:
            'A comprehensive finance solution designed for organizations experiencing growth, increased complexity, and evolving operational demands.',
        included: [
            'Full Accounting Operations',
            'Accounts Payable Management',
            'Accounts Receivable Management',
            'Payroll Oversight',
            'Compliance Support',
            'Controller Review',
            'KPI Dashboards',
        ],
        idealFor: [
            'Growing Businesses',
            'Scaling Organizations',
            'Companies requiring enhanced financial visibility',
        ],
        palette: 2,
    },
    strategicCfo: {
        slug: 'strategic-cfo',
        number: '03',
        title: 'Strategic CFO Package',
        tagline: 'Executive Financial Leadership',
        description:
            'Designed for organizations that require executive-level financial expertise, strategic planning, and forward-looking guidance to support long-term growth and complex business decisions.',
        included: [
            'Full Accounting Operations',
            'Fractional CFO Services',
            'Budgeting',
            'Forecasting',
            'Cash Flow Management',
            'Board Reporting',
            'Strategic Planning',
            'Financial Performance Reviews',
            'Executive Financial Leadership',
        ],
        idealFor: [
            'Mid-Sized Businesses',
            'Private Equity-Backed Companies',
            'Organizations preparing for rapid growth, financing, or acquisition',
        ],
        palette: 3,
    },
} as const satisfies Record<string, PackageDetail>;

export const spanishPackageDetails = {
    essentialAccounting: {
        slug: 'essential-accounting',
        number: '01',
        title: 'Contabilidad Esencial',
        tagline: 'Construya una base financiera sólida',
        description: 'Diseñado para empresas que buscan un soporte contable confiable, precisión financiera y mayor visibilidad operativa.',
        included: ['Contabilidad General', 'Conciliaciones Bancarias', 'Cierre Mensual', 'Estados Financieros', 'Reporte Financiero Mensual'],
        idealFor: ['Pequeñas empresas', 'Empresas en etapa inicial', 'Organizaciones que necesitan una base contable sólida'],
        palette: 1,
    },
    growthFinance: {
        slug: 'growth-finance',
        number: '02',
        title: 'Finanzas para el Crecimiento',
        tagline: 'Escale con confianza',
        description: 'Una solución financiera integral diseñada para organizaciones que experimentan crecimiento, mayor complejidad y nuevas necesidades operativas.',
        included: ['Operaciones Contables Integrales', 'Gestión de Cuentas por Pagar', 'Gestión de Cuentas por Cobrar', 'Supervisión de Nómina', 'Soporte de Cumplimiento', 'Revisión por Controller', 'Paneles de Indicadores (KPI)'],
        idealFor: ['Empresas en crecimiento', 'Organizaciones en expansión', 'Empresas que requieren mayor visibilidad financiera'],
        palette: 2,
    },
    strategicCfo: {
        slug: 'strategic-cfo',
        number: '03',
        title: 'Paquete Estratégico de CFO',
        tagline: 'Liderazgo Financiero Ejecutivo',
        description: 'Diseñado para organizaciones que requieren experiencia financiera a nivel ejecutivo, planificación estratégica y una visión de futuro para respaldar el crecimiento a largo plazo y la toma de decisiones complejas.',
        included: ['Operaciones Contables Integrales', 'Servicios de CFO Fraccional', 'Presupuestos', 'Proyecciones Financieras', 'Gestión del Flujo de Caja', 'Reportes para Junta Directiva', 'Planeación Estratégica', 'Evaluaciones del Desempeño Financiero', 'Liderazgo Financiero Ejecutivo'],
        idealFor: ['Empresas medianas', 'Empresas respaldadas por fondos de Private Equity', 'Organizaciones que se preparan para un crecimiento acelerado, procesos de financiamiento o adquisiciones'],
        palette: 3,
    },
} as const satisfies Record<string, PackageDetail>;
