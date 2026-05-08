export default function TopicIdeasResults({ ideas }){
    return(
        <div className="results-list">
            <ul>
                {ideas.map((idea, index) => {
                    <li key={index}>{idea}</li>
                })}
            </ul>
        </div>
    )
}