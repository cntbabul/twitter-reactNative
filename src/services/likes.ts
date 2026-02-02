import { supabase } from "@/lib/supabase";
import { NewLikeInput } from "@/types/types";

export const fetchLikesById = async (postId: string) => {
    const { data } = await supabase
        .from('likes')
        .select('*, user:profiles(*)')
        .eq('post_id', postId)
        .order('id', { ascending: true })
        .throwOnError()

    return data;
}

export const createLike = async (newLike: NewLikeInput) => {
    const { data } = await supabase
        .from('likes')
        .insert(newLike)
        .throwOnError()

    return data;
}

export const deleteLike = async (likeInfo: NewLikeInput) => {
    const { data } = await supabase
        .from('likes')
        .delete()
        .eq('post_id', likeInfo.post_id)
        .eq('user_id', likeInfo.user_id)
        .throwOnError()

    return data;
}