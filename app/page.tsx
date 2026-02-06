import { Metadata } from "next";


export const metadata: Metadata = {
  title: "My Blog – Learn Next.js",
  description: "A modern blog built with Next.js and App Router",
  keywords: ["Next.js", "React", "Blog", "SEO"],
  openGraph: {
    title: "My Blog – Learn Next.js",
    description: "A modern blog built with Next.js",
    url: "http://localhost:3000",
    siteName: "My Blog",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "My Blog Open Graph Image",
      },
    ],
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to Next.js!</h1>
      <p className="mt-4 text-lg">This is the home page.</p>
    </main>
  );
}