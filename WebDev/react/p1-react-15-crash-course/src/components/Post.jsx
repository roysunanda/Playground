import { useState } from "react";
import { useEffect } from "react";

function Post() {
  const [title, setTitle] = useState("Loading...");
  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomjokes/joke/random`,
      {
        signal: controller.signal,
      },
    )
      .then((res) => res.json())
      .then((data) => setTitle(data.data.content))
      .catch((err) => {
        if (err.name !== "AbortError") console.log(err);
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <>
      <p>{title}</p>
    </>
  );
}

export default Post;
