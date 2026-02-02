export default function SSRList({ posts, time }) {
  return (
    <div>
      <h1>SSR – Posts List</h1>
      <p>Rendered at: {time}</p>
 
      {posts.map(p => (
        <p key={p.id}>
          <a href={`/ssr/${p.id}`}>{p.title}</a>
        </p>
      ))}
    </div>
  );
}
 
export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts = await res.json();
 
  return {
    props: {
      posts,
      time: new Date().toLocaleTimeString(),
    },
  };
}