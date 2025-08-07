import { Boxes, Calendar, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Post {
  id: string;
  title: string;
  uri: string;
  date: string;
  excerpt: string;
  featuredImage: {
    node: {
      sourceUrl: string;
    };
  };
  categories: {
    edges: {
      node: {
        name: string;
      };
    }[];
  };
  content: string;
  author: {
    node: {
      id: string;
      name: string;
      avatar: {
        url: string;
      };
    };
  };
}

async function getPosts(): Promise<Post[]> {
  const query = `
  {
    posts {
      nodes {
        id
        title
        uri
        date
        excerpt
        featuredImage {
          node {
            sourceUrl(size: LARGE)
          }
        }
        categories {
          edges {
            node {
              name
            }
          }
        }
        author {
          node {
            name
            avatar {
              url
            }
          }
        }
      }
    }
  }
    `;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT}?query=${encodeURIComponent(
      query
    )}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      next : {
        revalidate: 0,
      }
    }
  );

  const { data }: { data: { posts: { nodes: Post[] } } } = await res.json();
  return data.posts.nodes;
}

export default async function PostList() {
  const posts: Post[] = await getPosts();

  return (
    <>
    <div className="flex flex-wrap gap-5">
      {posts.map((post) => (
          <div className="2xl:w-[32%] xl:w-[32%] lg:w-[50%] md:w-[50%] sm:w-[100%] key={post.uri}">
          <Link key={post.id} href={`/blogs/${post.uri}`}>
          <div className="border-r border-b border-l border-gray-400 lg:border-l-0 lg:border-t lg:border-gray-400 bg-white rounded-b lg:rounded-b-none lg:rounded-r p-4 flex flex-col justify-between leading-normal">
            <Image
              src={post.featuredImage.node.sourceUrl}
              className="thumbnail_image"
              width={600}
              height={300}
              alt="Feature Image"
            />
            <div className="relative mb-10">
            <Image
              className="rounded-full absolute bottom-[-35px] left-5"
              src={post.author.node.avatar?.url}
              width={75}
              height={75}
              alt={post.author.node.name}
            />
            </div>
            <div className="mb-8">
              <div className="text-gray-900 font-bold text-xl mb-2">
                <h1 className="line-clamp-1">{post.title}</h1>
              </div>
              <div className="flex items-center mb-4">
                <div className="text-sm flex gap-2 justify-start items-center">
                <User size={18} />
                  <p className="text-gray-900 leading-none text-[14px]">
                    By:
                    <span className="text-red-500 ml-2 text-[14px]">
                       {post.author.node.name}
                    </span>
                  </p>
                  ||<Calendar size={18} />
                  <p className="text-gray-600 text-[14px]">{post.date}</p> 
                  ||<Boxes size={18} />
                  <p className="text-gray-600 text-[14px]">
                    {post.categories.edges[0].node.name}
                  </p>
                </div>
              </div>
              <div className="line-clamp-3" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
            </div>
          </div>
          </Link>
        </div>
      ))}
      </div>
    </>
  );
}
