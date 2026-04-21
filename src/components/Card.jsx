import Button from "./Button";
import Toggle from "./Toggle";

function Card({ id, logo, name, description, isActive, remove, update }) {
    return (
        <>
            <div className="card">
                <div className="card-top">
                    <img src={logo} alt={name} />
                    <div className="card-text">
                        <h3>{name}</h3>
                        <p>{description}</p>
                    </div>
                </div>

                <div className="card-bottom">
                    <Button id={id} text="Remove" clickHandler={() => remove(id)} />
                    <Toggle id={id} isActive={isActive} update={update} />
                </div>
            </div></>
    )
}

export default Card;