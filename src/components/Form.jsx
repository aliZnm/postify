import { useState } from "react";
import TopicsIdeas from "./TopicsIdeas";
import TopicIdeasResults from "./TopicIdeasResults";

export default function(props){ 
    const [topics, setTopics] = useState([]);
    const [isShown, setIsShown] = useState(false);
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

    function showTopicIdeas(){
        setIsShown(prev => !prev);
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
            <TopicsIdeas onClick={showTopicIdeas}/>}

            {isShown &&
            <TopicIdeasResults />}
        </section>
    )
}