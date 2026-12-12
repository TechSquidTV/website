import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "techsquidtv-website",
    compatibilityDate: "2026-09-23",
    env: {
      CONTACT_RECIPIENT: bindings.secret(),
      FORM_RATE_LIMITER: bindings.rateLimit({
        namespace: "1001",
        simple: { limit: 5, period: 60 },
      }),
      RESEND_API_KEY: bindings.secret(),
      RESEND_NEWSLETTER_SEGMENT_ID: bindings.secret(),
      TURNSTILE_HOSTNAMES: bindings.text("techsquidtv.com,www.techsquidtv.com"),
      TURNSTILE_SECRET_KEY: bindings.secret(),
    },
    triggers: [
      triggers.fetch({
        pattern: "techsquidtv.com/*",
        zone: "659be8fb14a6d2a7d4a528620e6b519f",
      }),
    ],
  },
});
