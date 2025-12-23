import { useState } from "react";
import { toast } from "react-toastify";

function UseChatbotViewModel() {
  const [responseContent, setResponseContent] = useState("");
  const [query, setQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [showResponse, setShowResponse] = useState(false);

  const [chatHistory, setChatHistory] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchInput.trim())
      return toast.warning("Please enter a search query.");

    setQuery(searchInput);
    setSearchInput("");
    setResponseContent("");
    setShowResponse(true);

    setChatHistory((prev) => [
      ...prev,
      { sender: "user", message: searchInput },
    ]);
  };

  //   const fetchStreamingResponse = async () => {
  //     if (!query) return;
  //     try {
  //       const response = await fetch("http://202.47.59.77:8080/api/getAnswer", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Accept: "application/json",
  //         },
  //         body: JSON.stringify({ query, year: "2019" }),
  //       });

  //       if (!response.ok) {
  //         toast.error("Server error");
  //         return;
  //       }

  //       const decoder = new TextDecoder();
  //       const reader = response.body.getReader();
  //       let botMsg = "";

  //       while (true) {
  //         const { done, value } = await reader.read();
  //         if (done) break;

  //         const text = decoder.decode(value, { stream: true });

  //         // Split by newline in case streaming chunks multiple JSON lines
  //         for (let line of text.split("\n")) {
  //           line = line.trim();
  //           if (!line) continue;

  //           // If line starts with "data:", remove it
  //           if (line.startsWith("data:")) line = line.replace("data:", "").trim();

  //           try {
  //             const json = JSON.parse(line);
  //             const content = json.content || ""; // <-- extract only content
  //             if (content) {
  //               botMsg += content;
  //               setResponseContent(botMsg);
  //             }
  //           } catch (err) {
  //             // ignore partial JSON chunks
  //             continue;
  //           }
  //         }
  //       }

  //       // Add BOT final response to history
  //       setChatHistory((prev) => [...prev, { sender: "bot", message: botMsg }]);
  //     } catch (err) {
  //       toast.error("Failed to fetch streaming response");
  //       console.error(err);
  //     }
  //   };

  // Inside UseChatbotViewModel.js

  const fetchStreamingResponse = async () => {
    if (!query) return;
    try {
      const response = await fetch("http://202.47.59.77:8080/api/getAnswer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ query, year: "2019" }),
      });

      if (!response.ok) {
        toast.error("Server error");
        return;
      }

      const decoder = new TextDecoder();
      const reader = response.body.getReader();
      let botMsg = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const text = decoder.decode(value, { stream: true });

        for (let line of text.split("\n")) {
          line = line.trim();
          if (!line) continue;

          if (line.startsWith("data:")) line = line.replace("data:", "").trim();

          try {
            const json = JSON.parse(line);
            const content = json.content || "";
            if (content) {
              botMsg += content;
              setResponseContent(botMsg);
            }
          } catch (err) {
            continue;
          }
        }
      }

      setChatHistory((prev) => [...prev, { sender: "bot", message: botMsg }]);

      setResponseContent("");
    } catch (err) {
      toast.error("Failed to fetch streaming response");
      console.error(err);
    }
  };
  return {
    states: {
      responseContent,
      query,
      searchInput,
      showResponse,
      chatHistory,
    },
    functions: {
      handleSearch,
      fetchStreamingResponse,
      setQuery,
      setSearchInput,
      setResponseContent,
      setShowResponse,
    },
  };
}

export default UseChatbotViewModel;


