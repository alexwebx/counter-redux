import {Button} from "./Button.tsx";
import {useAppSelector} from "../common/hooks/useAppSelector.ts";
import {useAppDispatch} from "../common/hooks/useAppDispatch.ts";
import {incrementCountAC, resetCountAC} from "../app/app-reducer.ts";
import {
    selectCount,
    selectErrorSettings,
    selectIsChangeSettings,
    selectMaxValue,
    selectStartValue
} from "../app/app-selectors.ts";

/**
 * Главный счётчик
 */
export const Counter = () =>{

    const count = useAppSelector(selectCount); // главное число
    const startValue = useAppSelector(selectStartValue); // стартовое число
    const maxValue = useAppSelector(selectMaxValue); // максимальное число
    const isChangeSettings = useAppSelector(selectIsChangeSettings); // Проверка, начали ли изменять настройки
    const errorSettings = useAppSelector(selectErrorSettings); //  Проверка на ошибки в настройках (Общие)

    const dispatch = useAppDispatch();

    /**
     *  Увеличение на +1 счётчика
     */
    const incHandler = () =>{
        dispatch(incrementCountAC());
    }
    //-----------------------------------------

    /**
     *  Сбрасываем счётчик к стартовому значению
     */
    const resetHandler = () =>{
        dispatch(resetCountAC());
    }
    //-----------------------------------------

    // Что показываем на дисплее счётчика
    let displayCounter;

    if (isChangeSettings && !errorSettings) {
        displayCounter = <span className="counterz__text">enter value and press 'set'</span>;
    } else if (isChangeSettings && errorSettings) {
        displayCounter = <span className="counterz__text counterz__number_error">Incorrect value</span>;
    } else if (!isChangeSettings && !errorSettings){
        displayCounter = (
            <span className={`counterz__number ${count === maxValue ? 'counterz__number_error' : ''}`}>
      {count}
    </span>
        );
    }

    const disabledInc = count===maxValue || isChangeSettings; // логика блокировки кнопки inc
    const disabledReset = isChangeSettings || count===startValue; // логика блокировки кнопки reset

    return(
        <div className="counterz">
            <div className="counterz__main">
                <div className="counterz__box">
                    {displayCounter}
                </div>
                <div className="counterz__bottom">
                    <Button disabled={disabledInc} onclickHandler={incHandler} title={'inc'}/>
                    <Button disabled={disabledReset} onclickHandler={resetHandler} title={'reset'}/>
                </div>
            </div>
        </div>
    );
}