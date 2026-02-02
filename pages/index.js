export default function Home({ posts }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Static Site Generation Demo</h1>
 
      <p>This page is generated at BUILD TIME.</p>
 
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
 
/**
* Runs at BUILD TIME
* NOT on browser
*/
export async function getStaticProps() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );
 
  const posts = await res.json();
 
  return {
    props: {
      posts,
    },
  };
}