import localContent from "@/data/content.json";
import { supabase } from "@/lib/supabase";

export async function getContent() {
    try {
        const { data, error } = await supabase
            .from('site_content')
            .select('content')
            .eq('key', 'main_content')
            .single();

        if (error || !data) {
            console.warn('Supabase fetch failed or empty, falling back to local:', error);
            return localContent;
        }

        // Hybrid Strategy:
        // Use Supabase for Projects, Services, Contact, and Text content (to reflect Admin Panel/Previous state).
        // Override Branding and About Image from Local Content (to preserve recent specific user requests).
        return {
            ...data.content,
            branding: localContent.branding, // Keep 'MOTECHPRO' logo
            // about: { ...data.content.about, image: ... } override removed to allow Admin updates
            about: data.content.about || localContent.about,
            // Ensure projects come from Supabase
            projects: data.content.projects || localContent.projects,
            // Ensure archive structure exists
            archive: data.content?.archive || localContent.archive || { services: [], projects: [], messages: [], socialMedia: [] }
        };

    } catch (error) {
        console.error("Unexpected error fetching content", error);
        return localContent;
    }
}
