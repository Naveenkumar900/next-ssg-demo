export default function SSRPost({ post, time }) {
  return (
    <div>
      <h1>SSR – Post Details</h1>
      <p>Rendered at: {time}</p>
 
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}
 
export async function getServerSideProps({ params }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}`
  );
  const post = await res.json();
 
  return {
    props: {
      post,
      time: new Date().toLocaleTimeString(),
    },
  };
}
 