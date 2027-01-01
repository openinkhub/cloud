import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { engine } from './engine';

export const SESSION_COOKIE = 'oh_session';
export const SESSION_MAX_AGE = 12 * 60 * 60; // matches the Engine token (12 h)

export type Me = {
  id: string; wpUserId: string | null; companyName: string; website: string | null; industry: string | null; description: string | null;
  contactName: string | null; contactEmail: string | null; contactPhone: string | null; address: string | null;
  loginEmail: string | null; login: string | null; status: string; onHold?: boolean; holdNote?: string | null; actDate: string | null;
  backlinkPlan: string | null; guestPostLayer: number | null; onboardingCompleted: boolean;
  shortForm: { slots: number; details: { label: string; value: string }[]; pages: string[]; keywords: string[] } | null;
  servicePlan: string | null; services: string[]; hiddenLayers: number[]; servicePlanLabel: string | null; servicePrice: number | null; needsPlan: boolean; onboardingPending: boolean; onboardingUrl: string | null;
};

export async function sessionToken(): Promise<string | null> {
  return (await cookies()).get(SESSION_COOKIE)?.value || null;
}

// The signed-in customer, checked with the Engine on every request. No session or a refused one sends the visitor to /login.
export const requireCustomer = cache(async (): Promise<{ token: string; me: Me }> => {
  const token = await sessionToken();
  if (!token) redirect('/login');
  const r = await engine<Me>('/api/v1/portal/me', { token });
  if (!r.ok) redirect(r.status === 0 ? '/login?e=down' : '/login?e=expired');
  return { token, me: r.data };
});
