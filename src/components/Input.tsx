import {ChangeEvent} from "react";

type InputProps = {
    className: string,
    value: string,
    onChangeHandler: (e: ChangeEvent<HTMLInputElement>)=>void
}

export const Input = (props:InputProps) => {
    return (
        <input type="number" className={props.className} onChange={props.onChangeHandler} value={props.value} />
    )

}