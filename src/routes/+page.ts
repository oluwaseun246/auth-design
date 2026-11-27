import { redirect } from '@sveltejs/kit';

// Send visitors on "/" to the sign-in page.
export const load = () => {
	redirect(307, '/login');
};
