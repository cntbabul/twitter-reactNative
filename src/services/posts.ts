import { supabase } from '@/lib/supabase';
import { PostInput } from '@/types/types';

type StorageInput = {
    fileName: string;
    fileExtension: string;
    fileBuffer: Uint8Array;
}
type PaginationInput = {
    cursor?: string;
    limit?: number;
}

//fetch posts
export const fetchPosts = async (pageParams: PaginationInput) => {
    let query = supabase
        .from('posts')
        .select('*,user:profiles(*),nrOfComments:comments(count),nrOfLikes:likes(count)')
        .order('id', { ascending: false })

    if (pageParams.limit) {
        query = query.limit(pageParams.limit)
    }
    if (pageParams.cursor) {
        query = query.lt('id', pageParams.cursor)
    }
    const { data } = await query.throwOnError();
    return data;

}

//upload video to storage
export const uploadVideoToStorage = async (storageProps: StorageInput) => {
    const { fileName, fileExtension, fileBuffer } = storageProps;

    const { data, error } = await supabase
        .storage
        .from('videos')
        .upload(fileName, fileBuffer, {
            contentType: `video/${fileExtension}`,
        });

    if (error) {
        console.error('Upload error:', error);
        throw error;
    }

    const { data: urlData } = supabase
        .storage
        .from('videos')
        .getPublicUrl(fileName);

    return urlData.publicUrl;
}
//create post
export const createPost = async (newPost: PostInput) => {
    const { data, error } = await supabase
        .from('posts')
        .insert(newPost)
        .throwOnError()
    return data;
}

export const fetchPostsByUserId = async (userId: string) => {
    const { data } = await supabase
        .from('posts')
        .select('*')
        .eq('user_id', userId)
        .order('id', { ascending: false })
        .throwOnError();
    return data;
}
