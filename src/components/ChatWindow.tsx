import React from 'react';

const ChatWindow: React.FC = () => {
    const messages = [
        { id: 1, text: "Hey, how's it going?", sender: "User" },
        { id: 2, text: "I'm good, thanks! How about you?", sender: "Friend" },
        { id: 3, text: "Just working on some projects.", sender: "User" },
        { id: 4, text: "Sounds interesting! Need any help?", sender: "Friend" },
    ];

    const handleSummarize = () => {
        alert("Summary: This conversation is about project work and checking in.");
    };

    const handleSmartReply = () => {
        alert("Smart Reply Suggestion: 'I could use some help with my project!'");
    };

    return (
        <div>
            <h2>Chat Window</h2>
            <div>
                {messages.map(message => (
                    <div key={message.id}>
                        <strong>{message.sender}: </strong>{message.text}
                    </div>
                ))}
            </div>
            <button onClick={handleSummarize}>Summarize Thread</button>
            <button onClick={handleSmartReply}>Smart Reply Suggestion</button>
        </div>
    );
};

export default ChatWindow;