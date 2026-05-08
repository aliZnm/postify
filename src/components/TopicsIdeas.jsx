export default function TopicsIdeas(props){
    return(
        <div className="results-container">
            <button 
            onClick={props.onClick} 
            className="generate-btn"
            disabled={props.isLoading}
            >
                {props.isLoading ? "Loading.." : "Generate Ideas"}</button>
        </div>
    )
}