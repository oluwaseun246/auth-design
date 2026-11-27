export function isEmail(value: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export type Strength = { score: 0 | 1 | 2 | 3 | 4; label: string };

export function passwordStrength(pw: string): Strength {
	if (!pw) return { score: 0, label: '' };
	let score = 0;
	if (pw.length >= 8) score++;
	if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
	if (/\d/.test(pw)) score++;
	if (/[^A-Za-z0-9]/.test(pw)) score++;
	const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
	return { score: score as Strength['score'], label: labels[score] };
}
