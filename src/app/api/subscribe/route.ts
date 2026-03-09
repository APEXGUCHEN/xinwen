import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const { email } = await request.json()
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error: createError } = await resend.contacts.create({
        email: email
    });
    if (createError) {
        return NextResponse.json({ error: createError.message }, { status: 500 })
    }
    const { error: addError } = await resend.contacts.segments.add({
        email: email,
        segmentId: "98af98d8-06cd-46c8-a3d7-5bfa0e9d9f78"
    })
    if (addError) {
        return NextResponse.json({ error: addError.message }, { status: 500 })
    }
    return NextResponse.json('OK', { status: 200 })
}