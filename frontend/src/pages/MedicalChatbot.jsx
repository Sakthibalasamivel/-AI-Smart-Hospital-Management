import React, { useState } from "react";

// import { sendChatMessage } from "../services/chatbotApi";
import { sendChatMessage } from "../../services/chatbotApi";


function MedicalChatbot() {

    const [message, setMessage] = useState("");

    const [chats, setChats] = useState([]);

    const [loading, setLoading] = useState(false);


    const handleSend = async (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        const userMessage = message;

        setChats(prev => [

            ...prev,

            {
                type: "user",
                text: userMessage
            }

        ]);

        setMessage("");

        setLoading(true);

        try {

            const response = await sendChatMessage(
                userMessage
            );

            setChats(prev => [

                ...prev,

                {
                    type: "bot",
                    text: response.data.response
                }

            ]);

        }
         catch (error) {

            setChats(prev => [

                ...prev,

                {
                    type: "bot",
                    text: "Unable to connect to chatbot."
                }

            ]);

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="chatbot-container">

            <h2>AI Medical Chatbot</h2>

            <p>
                Ask general healthcare information questions.
            </p>

            <div className="chat-window">

                {chats.map((chat, index) => (

                    <div
                        key={index}
                        className={chat.type}
                    >

                        <strong>
                            {chat.type === "user"
                                ? "You"
                                : "Chatbot"}
                        </strong>

                        <p>{chat.text}</p>

                    </div>

                ))}

                {loading && <p>Chatbot is typing...</p>}

            </div>


            <form onSubmit={handleSend}>

                <input

                    type="text"

                    value={message}

                    onChange={(e) =>
                        setMessage(e.target.value)
                    }

                    placeholder="Ask your question..."

                />

                <button
                    type="submit"
                    disabled={loading}
                >

                    Send

                </button>

            </form>

            <p className="medical-note">

                Educational information only.
                Not a substitute for professional medical advice.

            </p>

        </div>

    );

}

export default MedicalChatbot;