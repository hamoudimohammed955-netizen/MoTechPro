import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Basic validation
        if (!body.name || !body.email || !body.message) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const { error } = await supabase
            .from('messages')
            .insert({
                name: body.name,
                email: body.email,
                subject: body.subject || "No Subject",
                message: body.message,
                read: false,
                date: new Date().toISOString()
            });

        if (error) throw error;

        return NextResponse.json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
        console.error("Error saving message:", error);
        return NextResponse.json({ error: 'Failed to save message' }, { status: 500 });
    }
}
