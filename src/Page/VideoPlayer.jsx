import React, { useState } from 'react'
import TopNav from '../Components/TopNav'
import { useParams } from 'react-router-dom'
import { videosData, comments } from "../../Store/data.js";
import Card from '../Components/Card.jsx'
import { FaThumbsUp, FaShare, FaRegCommentDots } from "react-icons/fa";

const VideoPlayer = () => {
    const { id } = useParams()
    const [commentInput, setCommentInput] = useState("");

    // Find the video by id (not filter, use find for single result)
    const videoById = videosData.find((video) => String(video.id) === String(id));
    console.log(videoById);

    return (
        <div className='bg-gray-50 min-h-screen'>
            <TopNav />
            <div className='flex flex-col lg:flex-row'>
                {/* Main Video & Details */}
                <div className='flex-1'>
                    <div className='w-full lg:w-[70vw] h-[30vh] sm:h-[40vh] md:h-[50vh] lg:h-[70vh] mx-auto mt-6 lg:ml-10 lg:mt-20'>
                        <iframe
                            className='w-full h-full rounded-sm'
                            src={videoById?.video || "https://www.youtube.com/embed/lVzb6pmel_E"}
                            title={videoById?.title || "YouTube video player"}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                    {/* Video Details Section */}
                    <div className="bg-white rounded-lg shadow p-4 sm:p-5 mx-2 sm:mx-6 lg:mx-10 mt-5 ">
                        {/* Channel Info & Actions */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <img
                                    src={videoById?.profileImg}
                                    alt={videoById?.channel}
                                    className="w-10 h-10 rounded-full"
                                />
                                <div>
                                    <div className="font-semibold">{videoById?.channel}</div>
                                    <div className="text-xs text-gray-500">{videoById?.views} • {videoById?.uploadTime}</div>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-2 sm:mt-0">
                                <button className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
                                    <FaThumbsUp /> Like
                                </button>
                                <button className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
                                    <FaShare /> Share
                                </button>
                            </div>
                        </div>
                        {/* Description */}
                        <div className="mt-4 text-gray-700 text-sm">
                            {videoById?.description || "No description available."}
                        </div>
                        {/* Comment Input */}
                        <div className="mt-6">
                            <input
                                type="text"
                                className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:border-blue-300"
                                placeholder="Add a comment..."
                                value={commentInput}
                                onChange={e => setCommentInput(e.target.value)}
                            />
                        </div>
                        {/* Comments Section (hidden on mobile) */}
                        <div className="mt-6 hidden sm:block">
                            <div className="font-semibold mb-2 flex items-center gap-2">
                                <FaRegCommentDots /> Comments
                            </div>
                            <div className="space-y-4">
                                {comments.map(comment => (
                                    <div key={comment.id} className="flex gap-3 items-start">
                                        <img src={comment.avatar} alt={comment.author} className="w-8 h-8 rounded-full" />
                                        <div>
                                            <div className="font-medium text-sm flex items-center gap-2">
                                                {comment.author}
                                                <span className="text-xs text-gray-400">{comment.time}</span>
                                            </div>
                                            <div className="text-xs text-gray-600">{comment.text}</div>
                                            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                                <FaThumbsUp className="text-gray-400" />
                                                {comment.likes}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                {/* Suggestions */}
                <div className='w-full lg:w-[400px] mt-8 lg:mt-20 px-2 sm:px-5 h-auto lg:h-screen  '>
                    <div className="grid grid-cols-1 gap-4">
                        {videosData.map((video) => (
                            <Card key={video.id} video={video} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VideoPlayer