import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
    try {
        const { data, error } = await supabase.from('site_content').select('*').limit(1);

        if (error) {
            return NextResponse.json({
                status: 'Error',
                message: error.message,
                details: error,
                code: error.code
            }, { status: 500 });
        }

        return NextResponse.json({
            status: 'Success',
            data,
            message: 'Connected to Supabase successfully'
        });
    } catch (err: any) {
        return NextResponse.json({
            status: 'Exception',
            message: err.message,
            stack: err.stack
        }, { status: 500 });
    }
}
