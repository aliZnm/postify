import { useState } from "react";
import TopicsIdeas from "./TopicsIdeas";
import TopicIdeasResults from "./TopicIdeasResults";

export default function(props){ 
    const [topics, setTopics] = useState([]);
    const [isShown, setIsShown] = useState(false);
    const [ideas, setIdeas] = useState([]);
    const [isLoading, setIsLoading] = useState(false);


    function getTopic(formData){
        const newTopic = formData.get("topic");
        if(newTopic !== ""){
            setTopics(prevTopics => [...prevTopics, newTopic]);
        }
    }

    function removeTopic(indexToRemove){
        setTopics(prevTopics => (
            prevTopics.filter((_, index) => index !== indexToRemove)
        ))
    }

    


    async function generateIdeas() {
        setIsLoading(true);
        setIsShown(false);

        try{
            const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01",
            "content-type": "application/json",
            "anthropic-dangerous-direct-browser-access": "true"
            },

            body: JSON.stringify({
                model: "claude-opus-4-6",
                max_tokens: 1024,
                messages: [
                    {
                        role: "user",
                        content: `Generate 5 creative social media content ideas based on these topics: ${topics.join(", ")}. Return only a numbered list, one idea per line, no extra explanation`
                    }
                ]
            })
        });
        
        const data = await response.json();
        console.log(data);
        const text = data.content[0].text;
        const lines = text.split("\n").filter(line => line.trim() !== "");
        console.log(lines);
        setIdeas(lines);
        setIsShown(true);
        setIsLoading(false);
        }
        catch(err){
            console.error("API error: ", err);
        }
        finally{
            setIsLoading(false);
        }
    }

   

    const topicList = topics.map((topic, index) => {
        return <div onClick={() => removeTopic(index)} key={index} className="topic-item">
            {topic}
            <span>x</span>
            </div>
    });

    return(
        <section>
            <h1>Enter at least 3 topics in mind:</h1>
            <form action={getTopic}>
                <input type="text" name="topic" />
                <button>Submit</button>
            </form>
            <div className="topic-item-container">{topicList}</div>

            {topics.length >= 3 &&
            <TopicsIdeas onClick={generateIdeas} isLoading={isLoading}/>}

            {isShown &&
            <TopicIdeasResults ideas={ideas}/>}
        </section>
    )
}