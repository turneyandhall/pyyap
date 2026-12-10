import { createClient } from "picosanity";

import { config } from "./config";

// Standard client for fetching data
export const sanityClient = createClient(config);

// Authenticated client for fetching draft documents
export const previewClient = createClient({
	...config,
	useCdn: false,
	token: process.env.SANITY_API_TOKEN ?? ``,
});

// Helper function to choose the correct client
export const getClient = (usePreview = false) =>
	usePreview ? previewClient : sanityClient;
