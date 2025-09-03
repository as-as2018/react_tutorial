import { useParams, useSearchParams } from "react-router-dom";

export default function PostDetail() {
  const { postId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  console.log("searchParams", searchParams.get("s"));
  

  // Example: Log all search parameters
  
  searchParams.forEach((value, key) => {
    console.log(`${key}: ${value}`);
  });

  // Example: Get a specific search parameter
  const sort = searchParams.get("sort");
  return (
    <>
      <h1>Post Detail Page</h1>
      <p>Details for post with ID: {postId}</p>
      <button
        onClick={() =>
          setSearchParams({ sort: sort === "asc" ? "desc" : "asc" })
        }
      >
        Sort: {sort === "asc" ? "Descending" : "Ascending"}
      </button>
    </>
  );
}
