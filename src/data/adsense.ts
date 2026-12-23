/** ca-pub-… id from PUBLIC_ADSENSE_CLIENT, or "" when AdSense is not configured. */
let client = import.meta.env.PUBLIC_ADSENSE_CLIENT?.trim() ?? "";
if (client.startsWith("pub-")) client = `ca-${client}`;

export const ADSENSE_CLIENT: string = client.startsWith("ca-pub-") && client.length > 10 ? client : "";
