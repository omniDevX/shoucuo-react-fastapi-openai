export const config = {
    api: {
        fastapiUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://shoucuo.fastapicloud.dev',
    },

    // Pagination defaults
    pagination: {
        defaultPageSize: 10,
        maxPageSize: 1000,
        pageSizeOptions: [5, 10, 20, 50, 100],
    },

    // UI Configuration
    ui: {
        defaultTheme: 'light',
        animationsEnabled: true,
    },

    // Feature flags
    features: {
        enableEmployeeSearch: true,
        enableEmployeeEdit: true,
        enableEmployeeDelete: true,
    },
};

export default config;
