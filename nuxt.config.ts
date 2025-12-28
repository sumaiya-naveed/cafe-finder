// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ["bootstrap/dist/css/bootstrap.min.css"],
  app: {
    head: {
      script: [
        { src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js', defer: true },

        {
          src: 'https://maps.googleapis.com/maps/apijs?key=YOUR_API_KEY &libraries=places',
          async: true,
          defer: true
        }

      ]
    }
  }
})



