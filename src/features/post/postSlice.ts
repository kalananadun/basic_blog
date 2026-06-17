import { createSlice, 
    nanoid, 
    createAsyncThunk, 
    createSelector,
    createEntityAdapter
 } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import axios from "axios";
import { sub } from "date-fns";

/* -------------------- TYPES -------------------- */

interface Reaction {
    thumbsup: number;
    wow: number;
    heart: number;
    rocket: number;
    coffee: number;
}

export type ReactionType = keyof Reaction;

interface Post {
    id: string;
    title: string;
    content: string;
    userId?: string | number;
    date: string;
    reaction: Reaction;
}


/* API response type (IMPORTANT: matches JSONPlaceholder) */
interface PostPayloadAction {
    id: number;
    title: string;
    body: string;
    userId: number;
}
const postsAdapter = createEntityAdapter<Post>({
    sortComparer : (a:Post,b:Post)=>{ return b.date.localeCompare(a.date)}
}) 
/* -------------------- INITIAL STATE -------------------- */

const initialState = postsAdapter.getInitialState({
    status: "idle",
    error: "",
    count:0
});
// BASE URL 
const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";
// entity Adapter 


/* -------------------- THUNK -------------------- */

export const fetchPosts = createAsyncThunk(
    "posts/fetchPosts",
    async () => {
        const response = await axios.get<PostPayloadAction[]>(POSTS_URL);
        return response.data;
    }
);

export const addNewPost = createAsyncThunk("posts/addNewPost",async (initialPost)=>{
    const response = await axios.post(POSTS_URL, initialPost);
    return response.data;
})

export const updatePost = createAsyncThunk("posts/updatePost",async (initialPost)=>{
    const {id} :any= initialPost;
    const response = await axios.put(`${POSTS_URL}/${id}`,initialPost);
    return response.data;
})

export const deletePost = createAsyncThunk("posts/deletePost",async (initialPost)=>{
    const {id} :any= initialPost;
    const response = await axios.delete(`${POSTS_URL}/${id}`);
    return response.data;
})

/* -------------------- SLICE -------------------- */

const postSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {
        addPost: {
            reducer(state, action: PayloadAction<Post>) {
                postsAdapter.addOne(state,action.payload);
            },
            prepare(title: string, content: string, userId: string | number) {
                return {
                    payload: {
                        id: nanoid(),
                        title,
                        content,
                        userId,
                        date: new Date().toISOString(),
                        reaction: {
                            thumbsup: 0,
                            wow: 0,
                            heart: 0,
                            rocket: 0,
                            coffee: 0
                        }
                    }
                };
            }
        },

        reactionAdded(
            state,
            action: PayloadAction<{ postId: string; reaction: ReactionType }>
        ) {
            const { postId, reaction } = action.payload;

            // const existingPost = state.entities.(post => post.id === pfindostId); replaced by 
            const existingPost = state.entities[postId];
             
            if (existingPost) {
                existingPost.reaction[reaction]++;
            }
        },
        incrementCount:(state)=>{
            state.count++;
        }
    },

    extraReducers: builder => {
        builder
            .addCase(fetchPosts.pending, state => {
                state.status = "loading";
            })

            .addCase(
                fetchPosts.fulfilled,
                (state, action) => {
                    state.status = "succeeded";

                    let min = 1;
                    //console.log(" debug at the 117 in postSlice.ts ");
                    const loadedPosts: Post[] = action.payload.map(post => ({
                        id: String(post.id),
                        title: post.title,
                        content: post.body, // FIX: body → content
                        userId: post.userId,
                        date: sub(new Date(), { minutes: min++ }).toISOString(),
                        reaction: {
                            thumbsup: 0,
                            wow: 0,
                            heart: 0,
                            rocket: 0,
                            coffee: 0
                        }
                    }));
                    //console.log(loadedPosts);
                    postsAdapter.addMany(state,loadedPosts)
                    // state.posts = state.posts.concat(loadedPosts);
                    
                }
            )

            .addCase(fetchPosts.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message ?? "Something went wrong";
            })
            .addCase(addNewPost.fulfilled,(state,action)=>{
                // create the post list 
                const loadedPost = action.payload.map(
                    (post:any)=>{
                        post.reaction={
                            thumbsup: 0,
                        wow: 0,
                        heart: 0,
                        rocket: 0,
                        coffee: 0
                        };
                        post.id= String(action.payload.id);
                        post.title = action.payload.title;
                        post.content= action.payload.body;
                        post.userId= action.payload.userId;
                        post.date= new Date().toISOString()
                        
                    }
                )
                postsAdapter.addOne (state,loadedPost)
            })
            .addCase(updatePost.fulfilled,(state,action)=>{
                if(!action.payload?.id){
                    return ;
                }
                postsAdapter.upsertOne(state,action.payload);

            }) 
            .addCase(deletePost.fulfilled, (state, action) => {
                if (!action.payload?.id) {
                    return;
                }
                const { id } = action.payload;
                postsAdapter.removeOne(state,id);
            });
        }
    });

/* -------------------- EXPORTS -------------------- */

export default postSlice.reducer;
export const { addPost, reactionAdded , incrementCount} = postSlice.actions;
export const getPostError = (state: RootState) =>
    state.posts.error;

export const getPostStatus = (state: RootState) =>
    state.posts.status;

//export const selectAllPosts = (state: RootState) =>{return state.posts.posts}

/*
export const getPostsByUserId = createSelector(
    [selectAllPosts,(state :RootState,userId:string)=>userId],
    (posts,userId)=>posts.filter(post=>post.userId==userId)
)
export const selectPostById = (state: RootState, postId : string)=>{
    //console.log("debug at the 173 in postSlice.ts");
    console.log("id: " + postId);
    console.log(state.posts.posts.find(post=>post.id==postId));
    return state.posts.posts.find(post=>post.id==postId);

}    

*/
// replaced with the 
export const {
    selectAll :selectAllPosts ,
    selectById :selectPostsById,
    selectIds :selectPostIds,


} =postsAdapter.getSelectors((state:RootState) =>{return state.posts})


export const getCount = (state:RootState)=>{return state.posts.count}

// memorised selector for optimisation 


export type { Post };
