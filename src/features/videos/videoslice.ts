
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';


// 1. Define the type for a single video object
export interface Video {
  id: number | string; // Use string if you want to use UUIDs, or number for numeric IDs
  title: string;
  videoUrl: string;
  description?: string; // description is optional
  // Add any other properties your video objects might have, e.g.:
  // thumbnail?: string;
  // duration?: number;
}

// 2. Define the type for the slice's state
interface VideosState {
  video: Video[];
}

// 3. Define the initial state with its type
const initialState: VideosState = {
  video: [],
};

export const videoSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    // 4. Type the action payload for addVideo
    // We expect the payload to contain all `Video` properties except `id`,
    // as `id` is generated within the reducer.
    addVideo: (state, action: PayloadAction<Omit<Video, 'id'>>) => {
      state.video.push({
        id: uuidv4(), // Generate a unique ID for the new video
        ...action.payload,
      });
    },
    // Example of another reducer with a typed payload for 'removeVideo'
    removeVideo: (state, action: PayloadAction<number>) => { // payload would be the video's ID
      state.video = state.video.filter(video => video.id !== action.payload);
    },
    // Example of 'updateVideo' reducer
    updateVideo: (state, action: PayloadAction<Video>) => { // payload is the updated video object
      const index = state.video.findIndex(video => video.id === action.payload.id);
      if (index !== -1) {
        state.video[index] = action.payload;
      }
    },
  },
});

// Export the action creator(s)
export const { addVideo, removeVideo, updateVideo } = videoSlice.actions;

// Export the reducer function
export default videoSlice.reducer;