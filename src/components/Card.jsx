const Card = (props) => {
    return (
        <div className={'Card ' + props.category}>
            <img src={props.image} alt={props.name} />
            <h3>{props.name}</h3>
            <h4>{props.category}</h4>
            <button>Visit Store</button>
        </div>
    )
}

export default Card