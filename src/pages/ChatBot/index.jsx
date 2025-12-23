
import React from "react";
import ChatbotView from "../../views/ChatBotView";
import UseChatbotViewModel from "../../viewmodels/UseChatViewModel";

function ChatBot() {
  const { states, functions } = UseChatbotViewModel();

  const {
    responseContent,
    query,
    searchInput,
    showResponse,
    chatHistory,
  } = states;

  const {
    handleSearch,
    fetchStreamingResponse,
    setSearchInput,
  } = functions;

  return (
    <ChatbotView
      responseContent={responseContent}
      query={query}
      searchInput={searchInput}
      chatHistory={chatHistory}
      showResponse={showResponse}
      onSearch={handleSearch}
      setSearchInput={setSearchInput}
      fetchStreamingResponse={fetchStreamingResponse}
    />
  );
}

export default ChatBot;


