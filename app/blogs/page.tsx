"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";


function BlogCard({ id, title, excerpt, date } : any) {
    return (
        <div className="border rounded-lg p-4 shadow-md">
            <h2 className="text-2xl font-bold mb-2">{title}</h2>
            <p className="text-gray-600 mb-4">{excerpt}</p>
            <p className="text-sm text-gray-500">{date}</p>
        </div>
    );
}



export default function Blog() {
    const [blogPostsData, setBlogPostsData] = useState([]);
    useEffect(()=>{
        fetch("/api/blog")
            .then(res => res.json())
            .then(data => setBlogPostsData(data));
    }, []);
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Blog Page</h1>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {blogPostsData.map((post: any) => (
          <Link href={`/blogs/${post.id}`} key={post.id}>
            <BlogCard {...post} />
          </Link>
        ))}
      </div>
      <p className="mt-4 text-lg">This is the blog page.</p>
    </main>
  );
}