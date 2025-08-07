import Image from "next/image";
import { GetPostResponse, Post } from "../../../../types";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";

async function getPost(uri: string): Promise<Post> {
  const query = `
    query GetPostByUri($uri: ID!) {
      post(id: $uri, idType: URI) {
        id
        title
        excerpt
        slug
        date
        featuredImage {
          node {
            id
            sourceUrl(size: LARGE)
          }
        }
        content(format: RENDERED)
        author {
          node {
            name
            avatar {
              url
            }
          }
        }
        categories {
          edges {
            node {
              name
            }
          }
        }
      }
    }
  `;

  const variables = {
    uri,
  };

  const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: {
      revalidate: 0,
    },
  });

  const responseBody: GetPostResponse = await res.json();

  if (responseBody && responseBody.data && responseBody.data.post) {
    return responseBody.data.post;
  } else {
    throw new Error("Failed to fetch the post");
  }
}

interface PostDetailsProps {
  params: {
    uri: string;
  };
}

export default async function PostDetails({ params }: PostDetailsProps) {
  const post: Post = await getPost(params.uri);
  return (
    <>
    <div className="blog-main py-[50px]">
        <div className="container key={post.slug}">
          <div className="header-blog">
            <h1 className="font-bold">{post.title}</h1>
            <div className="header-main flex justify-between items-center mt-3">
              <div className="auter-div flex justify-center items-center gap-3">
                <Image className="rounded-full w-[75px] h-[75px]" src={post.author.node.avatar.url} alt={post.author.node.name} width={50} height={50} />
                <div className="auther-detail">
                  <h5 className="font-semibold underline">{post.author.node.name}</h5>
                  <p>{post.date}</p>
                </div>
              </div>
              <div className="social-div">
                <ul className="flex gap-3">
                  <li><Link href={'#'} aria-label="Facebook"><Facebook className="bg-black text-white rounded-full w-[50px] h-[50px] p-3" size={18} /></Link></li>
                  <li><Link href={'#'} aria-label="Facebook"><Instagram className="bg-black text-white rounded-full w-[50px] h-[50px] p-3" size={18} /></Link></li>
                  <li><Link href={'#'} aria-label="Facebook"><Linkedin className="bg-black text-white rounded-full w-[50px] h-[50px] p-3" size={18} /></Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="Image-blog my-7 relative">
            <Image className="rounded-[20px] w-[100%] h-[550px]" src={post.featuredImage.node.sourceUrl} alt="Auther Image" width={1336} height={450} />
            <div className="category absolute top-4 right-4 font-semibold text-lg bg-white py-1 px-8 shadow-lg rounded-[16px]">{post.categories.edges[0].node.name}</div>
          </div>
          <div className="Contant-blog">
            <div className="flex flex-col gap-5" dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
        </div>
      </div>
      {/* <div className="card" key={post.slug}>
        <Image src={post.featuredImage.node.sourceUrl} width={1024} height={300} alt="Feature Image" />
        <h1>{post.title}</h1>
        <p>{post.date}</p>
        <Image
          src={post.author.node.avatar.url}
          width={50}
          height={50}
          className="rounded-full"
          alt={post.author.node.name}
        />
        <h6>{post.author.node.name}</h6>
        <div>{post.categories.edges[0].node.name}</div>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div> */}
    </>
  );
}
