import { MdSend } from "react-icons/md";
import { useState } from "react";

const ChatForm = ({ setChatHistory, chatHistory, generateBotResponse }) => {
  const [userMessage, setUserMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userMessage) return;

    setChatHistory((history) => [
      ...history,
      { role: "user", text: userMessage },
    ]);

    setTimeout(() => {
      setChatHistory((history) => [...history, { role: "model", text: "..." }]);

      generateBotResponse([
        ...chatHistory,
        { role: "user", text: userMessage },
      ]);
    }, 600);
    setUserMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-[#fff] mb-2 outline-1 outline-gray-300 focus-within:outline-blue-500 p-0.5  rounded-4xl shadow-sm  "
    >
      <input
        type="text"
        placeholder="message..."
        required
        autoComplete="off"
        className="outline-none border-none px-[17px] py-[0px] text-sm w-full peer h-[40px] "
        value={userMessage}
        onChange={(e) => setUserMessage(e.target.value)}
      ></input>
      <button className="  hover:bg-blue-500/100  text-[#fff] rounded-[50%] flex-shrink-0 mr-[4px] outline-none text-[1.15rem] cursor-pointer transition peer-valid:bg-blue-500/70 peer-invalid:hidden p-2">
        <MdSend size="20" />
      </button>
    </form>
  );
};

export default ChatForm;
