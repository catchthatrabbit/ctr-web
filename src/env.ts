import { defineEnvVars } from '@sveltejs/kit/env';

// Declare addon environment settings here; only explicitly public settings reach the browser.
export const variables = defineEnvVars({
	CAPTURE_COUNTRY: { schema: (value) => value },
	CAPTURE_CITY: { schema: (value) => value },
	CTR_POOL_API_AIDEN: { schema: (value) => value },
	CTR_POOL_API_WESLEY: { schema: (value) => value },
	CTR_POOL_API_HARPER: { schema: (value) => value },
	CTR_POOL_API_ROWAN: { schema: (value) => value },
	CTR_POOL_API_ELLIS: { schema: (value) => value }
});
