import React, { useState } from 'react';
import IcebreakerGenerator from './IcebreakerGenerator';

const NewChat: React.FC = () => {
    const [participantName, setParticipantName] = useState('');
    const [icebreaker, setIcebreaker] = useState('');

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setParticipantName(event.target.value);
    };

    const generateIcebreaker = () => {
        const icebreakers = [
            "What's your favorite way to spend a weekend?",
            "If you could travel anywhere, where would you go?",
            "What's a fun fact about yourself?",
            "What's your favorite book or movie?",
            "If you could have dinner with any historical figure, who would it be?"
        ];
        const randomIcebreaker = icebreakers[Math.floor(Math.random() * icebreakers.length)];
        setIcebreaker(randomIcebreaker);
    };

    return (
        <div>
            <h2>Start a New Chat</h2>
            <input
                type="text"
                placeholder="Enter participant's name"
                value={participantName}
                onChange={handleInputChange}
            />
            <button onClick={generateIcebreaker}>Generate Icebreaker</button>
            {icebreaker && <IcebreakerGenerator icebreaker={icebreaker} />}
        </div>
    );
};

export default NewChat;