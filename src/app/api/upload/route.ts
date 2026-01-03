import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file received." }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const filename = Date.now() + "_" + file.name.replaceAll(" ", "_");

        // Ensure uploads directory exists (Next.js public folder)
        const uploadDir = path.join(process.cwd(), "public/uploads");

        // Create directory if it doesn't exist (using fs promises directly might trigger error if we don't import mkdir, 
        // but usually public should exist. Let's assume public/uploads exists or create it)
        try {
            await writeFile(path.join(uploadDir, filename), buffer);
        } catch (error) {
            // If directory likely missing, try to create it (simple check)
            const fs = require('fs');
            if (!fs.existsSync(uploadDir)) {
                fs.mkdirSync(uploadDir, { recursive: true });
            }
            await writeFile(path.join(uploadDir, filename), buffer);
        }

        return NextResponse.json({
            success: true,
            url: `/uploads/${filename}`
        });

    } catch (error) {
        console.error("Upload failed:", error);
        return NextResponse.json({ error: "Upload failed." }, { status: 500 });
    }
}
