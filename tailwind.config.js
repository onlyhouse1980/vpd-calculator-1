/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    500: '#10b981',
                    600: '#059669',
                    900: '#064e3b',
                },
            },
            boxShadow: {
                'inner-light': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.03)',
            },
        },
    },
    plugins: [],
};
