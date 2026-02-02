import { supabase } from "@/lib/supabase";

export const fetchUsers = async (currentUserId: string) => {
    const { data } = await supabase
        .from('profiles')
        .select('*')
        .neq('id', currentUserId) // Exclude current user
        .throwOnError();

    return data;
}
