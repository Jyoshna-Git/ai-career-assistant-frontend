import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { getConversations, createConversation , sendMessage, getMessages} from "../services/chatService";

function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [conversations, setConversations] = useState([]);
    const [messages, setMessages] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [message, setMessage] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [newChatTitle, setNewChatTitle] = useState("");

    useEffect(() => {
    loadProfile();
    loadConversations();
    }, []);
     
    const loadProfile = async () => {
        try {
        const response = await api.get("/api/users/profile");
        setUser(response.data);
        } catch (error) {
        console.error("Error loading profile:", error);
        } finally {
        setLoading(false);
        }
    };

    const loadConversations = async () => {
        try {
        const response = await getConversations();
        setConversations(response);
        } catch (error) {
        console.error("Error loading conversations:", error);
        }
    };

    const openNewChatModal = () => {
    setNewChatTitle("");
    setShowModal(true);
    };

    const createNewChat = async () => {
         if (!newChatTitle.trim()) {
        return;
      }
        try {
        const conversation = await createConversation({ title: newChatTitle }); ;
        setSelectedConversation(conversation);
        setConversations([...conversations, conversation]);
        setMessages([]);
        setShowModal(false);
        } catch (error) {
        console.error("Error creating conversation:", error);
        }
    };

    const loadMessages = async (conversationId) => {
        try {
        const response = await getMessages(conversationId);
        setMessages(response);
        } catch (error) {
        console.error("Error loading messages:", error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    }

    const handleSend = async () => {
    if (!message.trim()) {
        alert("Please enter a message");
        return;
    }
    if(!selectedConversation){
        alert("Please select or create a conversation");
        return;
    }
    try{
        await sendMessage({
            conversationId: selectedConversation.id,
            message: message
        });
        setMessage("");
        await loadMessages(selectedConversation.id);
    }
    catch(error){
        console.error("Error sending message:", error);
    }
    };

    return (
        <div className="container-fluid"
            style={{
                height: "100vh",
                overflow: "hidden"
            }}
        >
            <div className="row h-100">
                {/* Sidebar */}
                <div
                    className="col-3 bg-dark text-white p-3 d-flex flex-column"
                    style={{
                        height: "100vh"
                    }}
                >
                    <h4>
                        AI Career Assistant
                    </h4>
                    <button className="btn btn-primary w-100 mt-3"
                        onClick={openNewChatModal}
                    >
                        + New Chat
                    </button>
                    <hr />
                    <div className="conversations-list flex-grow-1 "
                        style={{
                            overflowY: "auto"
                        }}
                    >
                        {Array.isArray(conversations) &&
                        conversations.map((conversation) => (
                            <div
                                key={conversation.id}
                                className="p-2 border-bottom cursor-pointer"
                                onClick={() => {setSelectedConversation(conversation);
                                    loadMessages(conversation.id)
                                }}

                            >
                                {conversation.title}
                            </div>
                        ))}
                    </div>
                    <div className="mt-auto pt-3">
                        <button
                            className="btn btn-danger"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
                {/* Chat Area */}
                <div className="col-9 d-flex flex-column"
                    style={{
                        height: "100vh",
                        overflow: "hidden"
                    }}
                >
                   {
                    (!selectedConversation) ? (
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                            <h3> Hii {user ? user.name : "User"}! 👋 </h3>
                            <p className="text-muted">
                                Start a new conversation to get career advice, resume reviews, interview prep and more!
                            </p>
                        </div>
                    ) : 
                    (   
                        <div className="d-flex flex-column flex-grow-1"
                        style={{
                            minHeight: 0
                        }}
                        >
                            <div className="p-3 border-bottom">
                                <h5>
                                    {selectedConversation.title}
                                </h5>
                            </div>
                            <div className="flex-grow-1 p-3"
                                        style={{
                                            minHeight: 0,
                                            overflowX: "hidden",
                                            overflowY: "auto"
                                        }}>
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={msg.role === "USER" ? "text-end mb-3" : "text-start mb-3"}
                                    >

                                        {/* <small className="d-block text-muted mb-1">

                                            {msg.role === "USER"
                                                ? "You"
                                                : "AI Assistant"}

                                        </small> */}
                                        <span
                                            className={
                                                msg.role === "USER"
                                                    ? "badge bg-primary p-3"
                                                    : "badge bg-secondary p-3"
                                            }
                                            style={{
                                                maxWidth: "75%",
                                                whiteSpace: "pre-wrap",
                                                wordBreak: "break-word",
                                                overflowWrap: "break-word",
                                                display: "inline-block",
                                                textAlign: "left"
                                            }}
                                        >
                                            {msg.content}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )
                    }
                    {/* Input Area */}
                    <div className="p-3 border-top">
                        <div className="input-group">
                            <input
                                className="form-control"
                                placeholder="Ask your career question..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {    
                                        handleSend();
                                    }   
                                }}
                            />
                            <button
                                className="btn btn-primary"
                                onClick={handleSend}
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {
    showModal && (

        <div
            className="modal d-block"
            tabIndex="-1"
        >

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5
                            className="modal-title"
                        >
                            Create New Conversation
                        </h5>

                        <button
                            type="button"
                            className="btn-close"
                            onClick={() =>
                                setShowModal(
                                    false
                                )
                            }
                        />

                    </div>

                    <div className="modal-body">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter conversation title"
                            value={
                                newChatTitle
                            }
                            onChange={(e) =>
                                setNewChatTitle(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="modal-footer">

                        <button
                            className="btn btn-secondary"
                            onClick={() =>
                                setShowModal(
                                    false
                                )
                            }
                        >
                            Cancel
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={
                                createNewChat
                            }
                        >
                            Create
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}
        </div>
    );
}

export default Dashboard;