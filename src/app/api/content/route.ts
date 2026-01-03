import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { getContent } from '@/lib/content';

const CONTENT_KEY = 'main_content';

export async function GET() {
    try {
        const content = await getContent();
        return NextResponse.json(content || {});
    } catch (error) {
        console.error('Failed to read content:', error);
        return NextResponse.json({ error: 'Failed to read content' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const { error } = await supabase
            .from('site_content')
            .upsert({
                key: CONTENT_KEY,
                content: body,
                created_at: new Date().toISOString() // Should ideally update updated_at if schema had it, but upsert works
            }, { onConflict: 'key' });

        if (error) throw error;

        return NextResponse.json({ success: true, message: 'Content updated' });
    } catch (error) {
        console.error('Supabase update error:', error);
        return NextResponse.json({ error: 'Failed to update content' }, { status: 500 });
    }
}
