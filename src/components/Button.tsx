
type ButtonProps = {
    onclickHandler: () =>void,
    title: string,
    disabled?: boolean
}
export const Button = (props:ButtonProps) =>{
    return(
        <button className="counterz__btn" disabled={props.disabled} onClick={props.onclickHandler}>{props.title}</button>
    );
}