import { MdSmartToy, MdArrowDropDown } from "react-icons/md";
import { FaComment } from "react-icons/fa";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./assets/ChatMessage";
import { useState, useRef, useEffect } from "react";
import axios from "axios";
const App = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const chatBodyRef = useRef();

  const generateBotResponse = async (history) => {
    history = history.map((a) => {
      return { role: a.role, parts: [{ text: a.text }] };
    });

    try {
      setChatHistory((prev) => [
        ...prev,
        { role: "model", text: "", loading: true },
      ]);

      const response = await axios.post(import.meta.env.VITE_API_URL, {
        contents: history,
      });

      const apiResponseTest = response.data.candidates[0].content.parts[0].text
        .replace(/[^a-zA-Z0-9أ-ي!?., ]/g, "")
        .replace(/\s+/g, " ")
        .trim();

      setChatHistory((prev) => {
        return prev.map((message, index, arr) => {
          return index === arr.length - 1 && message.loading
            ? { role: "model", text: apiResponseTest, loading: false }
            : message;
        });
      });
    } catch (error) {
      console.log(
        "Server message:",
        error.response?.data || "No response data"
      );
      console.log("HTTP status:", error.response?.status || "No status code");
      console.log("Axios error message:", error.message || "No Axios message");
    }
  };

  useEffect(() => {
    chatBodyRef.current.scrollTo({
      top: chatBodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatHistory]);
  return (
    <div className="w-full min-h-screen bg-blue-200 flex items-center justify-center ">
      <div className=" h-screen sm:h-[600px] w-full sm:w-[500px] sm:rounded-xl  bg-[#fff] my-custom-height  shadow-md overflow-hidden relative ">
        <div className="chat-header bg-blue-500/70 flex justify-between items-center px-[22px] py-[15px]">
          <div className="flex gap-2.5 items-center">
            <span className="bg-[#fff] rounded-full   p-2 flex-shrink-0   ">
              <MdSmartToy size="20" className="fill-blue-500/70" />
            </span>
            <h2 className="text-[#fff] text-[1.3rem] font-[600]  ">Chatbot</h2>
          </div>
          <button className="border-none outline-none cursor-pointer text-[1.9rem]  rounded-full text-[#fff] hover:bg-blue-500/100 transition">
            <MdArrowDropDown size="35" />
          </button>
        </div>
        <div
          ref={chatBodyRef}
          className="chat-body h-[460px] px-[22px] py-[25px] overflow-y-auto flex flex-col gap-5 mb-20.5  [scrollbar-width:thin]  "
        >
          <div className="bot-message flex gap-3  item-center ">
            <span className="bg-blue-500/70 f rounded-full   mt-4 flex-shrink-0 flex  h-[40px]  items-center p-2     ">
              <MdSmartToy size="20" className="fill-[#fff]" />
            </span>
            <p className="px-[16px] py-[12px] max-w-[75%] bg-[#F6F2FF] rounded-xl break-words whitespace-pre-line text-sm ">
              Hey there 👋, <br /> how can help you today?
            </p>
          </div>
          {chatHistory.map((chat, index) => {
            return <ChatMessage key={index} chat={chat} />;
          })}
        </div>
        <div className="chat-footer absolute bottom-0 w-full bg-[#fff] px-[22px] pt-[15px] pb-[20px]">
          <ChatForm
            setChatHistory={setChatHistory}
            chatHistory={chatHistory}
            generateBotResponse={generateBotResponse}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
