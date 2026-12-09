import { redirect } from '@sveltejs/kit';

export function GET() {
	redirect(302, 'https://youtu.be/dQw4w9WgXcQ', { external: true });
}
