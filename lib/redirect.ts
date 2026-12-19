import { NextResponse } from 'next/server';

// Behind the host's proxy the request URL is the internal address (0.0.0.0:3000), so never build an absolute redirect from it:
// a relative Location is resolved by the browser against the address the customer actually used.
export const seeOther = (path: string) => new NextResponse(null, { status: 303, headers: { Location: path } });
