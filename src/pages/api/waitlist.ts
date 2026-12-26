// The waitlist form. How it's checked and sent: lib/leads.ts.
import type { APIRoute } from 'astro';
import { waitlist } from '../../content/forms';
import { receive } from '../../lib/leads';

export const prerender = false;
export const POST: APIRoute = ({ request }) => receive(request, waitlist);
