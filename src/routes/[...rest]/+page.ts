import { redirect } from '@sveltejs/kit';

// Any URL that isn't a real page (e.g. /terms, /privacy, /support) goes to sign-in
// instead of showing a 404.
export const load = () => {
	redirect(307, '/login');
};
