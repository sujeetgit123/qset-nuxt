import type { Config } from 'tailwindcss'

// Theme colors approximating the Angular app's SCSS palette
// (blue sidebar/header, orange action buttons).
export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        themis: {
          blue: '#1b2a4e',
          'blue-light': '#28407a',
          orange: '#f26722',
          'orange-dark': '#d9541a',
        },
      },
    },
  },
}
