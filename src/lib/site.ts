/**
 * Site-wide settings that are not content (content lives in src/content/).
 */

/**
 * Umami website ID (stats.lbn-consulting.com → Websites → LBN Consulting → Settings).
 * Set to '' to disable analytics: no script is injected. In that case, also update the
 * "Données personnelles et cookies" section of src/content/legal/*.md.
 */
export const umamiWebsiteId = 'ad65015c-dcfe-4d7d-8507-9d7d495a9e24';

/** Script of the self-hosted Umami (Render, Frankfurt). */
export const umamiScriptUrl = 'https://stats.lbn-consulting.com/script.js';

/**
 * Hostnames where tracking is allowed. Anything else (localhost, previews)
 * is ignored by the tracker thanks to `data-domains`.
 */
export const umamiDomains = ['www.lbn-consulting.com', 'lbn-consulting.com', 'djamelpf.github.io'];
