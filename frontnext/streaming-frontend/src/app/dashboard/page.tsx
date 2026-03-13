'use client';
import VideoPlayerHome from "@/components/VideoPlayerHome/VideoPlayerHome";


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <VideoPlayerHome src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
      

    </main>
  );
}
