export default function Header(props){
    return(
        <header>
            <div className="logo-wrapper">
                <h1 className="logo">Postify</h1>
                <span className="logo-sub">AI CONTENT GENERATOR</span>
            </div>
            <button onClick={() => props.onClick()}>{props.buttonText}</button>
        </header>
    )
}