"use client";

import { useState, useEffect, useMemo } from "react";
import { getRepo } from "@/app/_lib/getRepo";
import CardItem from "./CardItem";

function CardList() {
  const [username, setUsername] = useState("vercel");
  const [usernameInput, setUsernameInput] = useState("");
  const [allRepos, setAllRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filterInput, setFilterInput] = useState("");
  const [currentUser, setCurrentUser] = useState("vercel");
  useEffect(() => {
    async function fetchRepos() {
      setLoading(true);
      setError("");
      try {
        let { data, error } = await getRepo({ username });

        setAllRepos(data);
        if (error) {
          setError(error);
          setCurrentUser("vercel");
        } else {
          setCurrentUser(username);
        }
      } catch (error) {
        setError(error);
        setAllRepos([]);
        throw error;
      }

      setLoading(false);
    }
    fetchRepos();
  }, [username]);

  const cleanedInput = filterInput.trim();
  const repos = useMemo(() => {
    return cleanedInput
      ? allRepos.filter((repo) =>
          repo.name.toLowerCase().includes(cleanedInput.toLowerCase()),
        )
      : allRepos;
  }, [allRepos, filterInput]);

  const repositoryName = cleanedInput;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUsername = usernameInput.trim();
    if (newUsername) {
      setUsername(newUsername);
      setFilterInput("");
      setError("");
    }
  };

  return (
    <div>
      <div className="mb-2 p-2 ">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter GitHub username"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            className="border p-2 mr-2"
          />
          <button type="submit" className="bg-blue-500 text-white p-2 rounded">
            Search
          </button>
        </form>
        <div className="mt-4">
          <input
            type="text"
            name="Repository name"
            placeholder="Enter repository name"
            value={filterInput}
            onChange={(e) => setFilterInput(e.target.value)}
            className="border p-2 mr-2"
          />
        </div>
      </div>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500 mb-4 px-2">{error}</div>}
      {!loading && !error && repos.length === 0 && (
        <div className=" px-2">No repos found</div>
      )}
      <div className="mb-1 p-2 ">
        <p>Showing repositories for user: {currentUser}</p>
        <p> {repositoryName ? `filtered by: ${repositoryName}` : ""}</p>
      </div>
      {repos.length > 0 && (
        <div>
          {repos.map((repo) => (
            <CardItem key={repo.id} repo={repo} />
          ))}
        </div>
      )}
      {filterInput && repos.length === 0 && (
        <div className="text-red-500 px-2">
          No repositories match the filter criteria.
        </div>
      )}
    </div>
  );
}

export default CardList;
