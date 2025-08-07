// types.ts
export interface Post {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  featuredImage: {
    node: {
      id: string;
      sourceUrl: string;
    };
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
  categories: {
    edges: {
      node: {
        name: string;
      };
    }[];
  };
}

export interface GetPostResponse {
  data: {
    post: Post;
  };
}