import Link from "next/link";

function CardItem({ repo }) {
  return (
    <div className="border p-4 m-2 rounded" style={{ borderColor: "#d1d5db" }}>
      <h3 className="font-bold">{repo.name}</h3>
      {repo.description ? (
        <p>{repo.description}</p>
      ) : (
        <p>No description, website, or topics provided.</p>
      )}
      {repo.language && <p>Language: {repo.language}</p>}
      <p>Stars: {repo.stargazers_count}</p>
      <Link href={repo.html_url} style={{ color: "#3b82f6" }}>
        View on GitHub
      </Link>
    </div>
  );
}

export default CardItem;
