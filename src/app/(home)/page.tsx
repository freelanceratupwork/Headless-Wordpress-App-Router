import React from "react";
import Link from "next/link";

function page() {
  return (
    <>
    <div className="container p-[50px]">
      <Link className="bg-black text-white py-4 px-9" href={'/blogs'} aria-label="Blog Page" >Blog Page</Link>
    </div>
      {/* <div className="blog-main py-[50px]">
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
            <Image className="rounded-[20px] w-[100%] h-[450px]" src={post.featuredImage.node.sourceUrl} alt="Auther Image" width={1336} height={450} />
            <div className="category absolute top-4 right-4 font-semibold text-lg bg-white py-1 px-8 shadow-lg rounded-[16px]">{post.categories.edges[0].node.name}</div>
          </div>
          <div className="Contant-blog">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
        </div>
      </div> */}
    </>
  );
}

export default page;
