import { NextResponse } from "next/server";


export async function GET(){
    return NextResponse.json(
        [
            {id:1, title:"First Blog Post", excerpt:"This is the excerpt of the first blog post.", date:"2024-06-01"},
            {id:2, title:"Second Blog Post", excerpt:"This is the excerpt of the second blog post.", date:"2024-06-15"},
            {id:3, title:"Third Blog Post", excerpt:"This is the content of the third blog post.", date:"2024-06-30"},
        ]
    );
}