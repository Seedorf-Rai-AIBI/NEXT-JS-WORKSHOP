"use client";

import { useParams } from "next/navigation";

export default function BlogPost() {
  const params = useParams();

  return (
    <div>
      <h1>Blog Post</h1>
      <p>Blog ID: {params.id}</p>
    </div>
  );
}
