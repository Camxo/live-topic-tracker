async function fetchTweets() {
  const input = document.getElementById("topicInput");
  const query = input ? input.value : "AI";
  const resultsDiv = document.getElementById("results");

  if (!resultsDiv) {
    console.error("Element with id 'results' not found.");
    return;
  }

  resultsDiv.innerHTML = "Loading...";

  try {
    const response = await fetch("http://localhost:3000/api/tweets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: query }),
    });

    const data = await response.json();
    console.log("Received data:", data);

    resultsDiv.innerHTML = "";

    const tweets = data?.data || data?.results || [];

    if (tweets.length) {
      tweets.forEach((tweet) => {
        const div = document.createElement("div");
        div.className = "tweet";
        div.textContent = tweet.text || tweet.content || JSON.stringify(tweet);
        resultsDiv.appendChild(div);
      });
    } else {
      resultsDiv.innerHTML = "No tweets found.";
    }
  } catch (error) {
    console.error("Error fetching tweets:", error);
    resultsDiv.innerHTML = "Error fetching tweets.";
  }
}
