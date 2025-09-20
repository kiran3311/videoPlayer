import React, { useRef, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../app/store';
import { addVideo, removeVideo, updateVideo } from './videoslice';
import { TextField, Button, Card, CardContent, CardMedia, Typography, CardActions } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';

const VideoList  = () => {
    const videos = useSelector((state: RootState) => state.video.video);
    const dispatch = useDispatch()
    const [list, setList] = useState({ id: '', title: '', videoUrl: '', description: '' });
    const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

    const handleAddVideo = () => {
        if (list.id) {
            dispatch(updateVideo(list));
        }
        else {
            const newVideo = { ...list, id: uuidv4() }
            // setList(newVideo)
            dispatch(addVideo(newVideo));
        }

        console.log("Video added:", videos);
        setList({ id: '', title: '', videoUrl: '', description: '' }); // Reset the form
    }

 console.log("Video added:", videos)


    const deleteCard = (id:any)=>{
        dispatch(removeVideo(id));
        console.log("Video deleted:", id);
    }


    const vidonchange = (e: any) => {
        const file =  e.target.files?.[0];
        if (file) {
            const videoUrl = URL.createObjectURL(file);
            setList({ ...list, videoUrl });
        }
    }



    const handlePlay = (id : any) => {
        const videoElement = videoRefs.current[id];
        if (videoElement) {
            videoElement.play();
        }
    }


    return (
        <>
            <div className='flex flex-col items-center justify-center gap-2 mb-3'>
                <TextField id="outlined-basic" label="Title" variant="outlined" onChange={(e) => { setList({ ...list, title: e.target.value }) }} value={list.title} required />
                <TextField id="outlined-basic" label="Description" variant="outlined" onChange={(e) => { setList({ ...list, description: e.target.value }) }} value={list.description} required />
               <Button variant="contained"> <input
                type='file'
                accept='video/*'
                onChange={vidonchange}
               /></Button>
               
                <Button variant="contained" onClick={() => { handleAddVideo() }}>Submit</Button>
            </div>

            <div >
                <div>

                </div>
                <div className='flex gap-4 border-2 border-gray-300 bg-green-700 p-4 rounded-lg flex-wrap justify-center items-center'>


                    {videos.map((vd) => {
                        return (
                            <>
                                <Card key={vd.id}>
                                    <CardMedia 
                                    ref={(rf)=>(videoRefs.current[vd.id] = rf as HTMLVideoElement)}
                                    component={'video'}
                                    controls
                                    src={vd.videoUrl}
                                    style={{ width: '300px', height: '200px' }}
                                    />
                                    <CardContent>
                                        <Typography>{vd.title}</Typography>
                                        <Typography>{vd.description}</Typography>
                                        <CardActions>
                                            <Button variant="contained" onClick={() => handlePlay(vd.id)}>Play</Button>
                                            <Button onClick={()=>{deleteCard(vd.id)}} variant="contained">Delete</Button>
                                        </CardActions>
                                    </CardContent>
                                </Card>
                            </>
                        )
                    })}


                </div>

            </div>
        </>
    )
}

export default VideoList