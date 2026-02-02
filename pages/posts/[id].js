export default function PostDetails({ post }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Post Details Page</h1>
 
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}
 
/**
* STEP 1: Tell Next.js which paths
* should be generated at BUILD TIME
*/
export async function getStaticPaths() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );
 
  const posts = await res.json();
 
  const paths = posts.map((post) => ({
    params: { id: post.id.toString() },
  }));
 
  return {
    paths,
    fallback: false, // only build-time pages allowed
  };
}
 
/**
* STEP 2: Fetch data for EACH page
*/
export async function getStaticProps({ params }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}`
  );
 
  const post = await res.json();
 
  return {
    props: {
      post,
    },
  };
}