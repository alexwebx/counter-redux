import {Button} from "./Button.tsx";
import {ChangeEvent, useEffect, useState} from "react";
import {Input} from "./Input.tsx";
import {useAppSelector} from "../common/hooks/useAppSelector.ts";
import {useAppDispatch} from "../common/hooks/useAppDispatch.ts";
import {
    changeErrorSettingsAC,
    changeIsChangeSettingsAC,
    changeMaxValueAC,
    changeStartValueAC,
    resetCountAC
} from "../app/app-reducer.ts";
import {
    selectIsChangeSettings,
    selectLocalStorageNameMaxValue,
    selectLocalStorageNameStartValue,
    selectMaxValue,
    selectStartValue
} from "../app/app-selectors.ts";
import {saveState} from "../common/localStorage.ts";

/**
 *  Настройка счётчика
 */
export const Settings = () =>{
    const startValue = useAppSelector(selectStartValue); // стартовое число
    const maxValue = useAppSelector(selectMaxValue); // максимальное число
    const isChangeSettings = useAppSelector(selectIsChangeSettings); // Проверка, начали ли изменять настройки

    const localStorageNameMaxValue = useAppSelector(selectLocalStorageNameMaxValue); // название ключа для значения - maxValue
    const localStorageNameStartValue = useAppSelector(selectLocalStorageNameStartValue); // название ключа для значения - startValue

    const dispatch = useAppDispatch();

    const [errorInputStartValue, setErrorInputStartValue] = useState(false); // ошибка для input - Start Value
    const [errorInputMaxValue, setErrorInputMaxValue] = useState(false); // ошибка для input - Max Value

    const disabledSet = errorInputStartValue || errorInputMaxValue || !isChangeSettings; // логика блокировки кнопки set

    const classNameMaxVal = `counterz__input ${errorInputMaxValue ? 'counterz__input_error' : ''}`; // логика для формирования класса Max Value
    const classNameStartVal = `counterz__input ${errorInputStartValue ? 'counterz__input_error' : ''}`; // логика для формирования класса Start Value

    /**
     * Следим за переменными ошибок и запускаем функцию checkSettings
     */
    useEffect(() => {
        checkSettings();
    }, [errorInputStartValue, errorInputMaxValue]);

    /**
     * Проверяем все ли настройки в порядке
     */
    const checkSettings = () =>{
        if(!errorInputStartValue && !errorInputMaxValue){
            dispatch(changeErrorSettingsAC({errorSettings: false}))
        }else{
            dispatch(changeErrorSettingsAC({errorSettings: true}))
        }
    }
    //-----------------------------------------

    /**
     * Применяем настройки и снимаем режим изменения
     */
    const setHandler = () =>{
        dispatch(changeIsChangeSettingsAC({isChangeSettings: false}))
        dispatch(resetCountAC())
        saveState<number>(localStorageNameMaxValue, maxValue);
        saveState<number>(localStorageNameStartValue, startValue);
    }
    //-----------------------------------------

    /**
     * Функция для отлова ошибок и подсветки определённого инпута
     * @param start - стартовое значение
     * @param max - максимальное значение
     */
    const checkStartMaxVal = (start: number, max: number ) =>{
        if (max <= 0 || max <= start) {
            setErrorInputMaxValue(true);
        } else {
            setErrorInputMaxValue(false);
        }

        if (start >= max || start < 0) {
            setErrorInputStartValue(true);
        } else {
            setErrorInputStartValue(false);
        }
    }
    //-----------------------------------------

    /**
     * Функция для инпута StartVal
     */
    const onChangeMaxValHandler = (e: ChangeEvent<HTMLInputElement>) => {
        dispatch(changeIsChangeSettingsAC({isChangeSettings: true}));

        let rawValue = e.currentTarget.value;
        let intValue = parseInt(rawValue, 10);

        if (isNaN(intValue)) {
            setErrorInputStartValue(true);
            dispatch(changeMaxValueAC({ maxValue: 0 })); // чтобы value не падал
            return;
        }

        dispatch(changeMaxValueAC({ maxValue: intValue }));
        checkStartMaxVal(startValue, intValue);
    };

    //-----------------------------------------

    /**
     * Функция для инпута MaxVal
     */
    const onChangeStartValHandler = (e: ChangeEvent<HTMLInputElement>) => {
        dispatch(changeIsChangeSettingsAC({ isChangeSettings: true }));

        let rawValue = e.currentTarget.value;
        let intValue = parseInt(rawValue, 10);

        if (isNaN(intValue)) {
            setErrorInputMaxValue(true);
            dispatch(changeStartValueAC({ startValue: 0 }));
            return;
        }
        dispatch(changeStartValueAC({ startValue: intValue }));
        checkStartMaxVal(intValue, maxValue);
    };

    //-----------------------------------------

    return(
        <div className="counterz">
            <div className="counterz__settings">
                <div className="counterz__box">
                    <div className="counterz__row">
                        <p className="counterz__text">max value</p>
                        <Input className={classNameMaxVal} value={String(maxValue)} onChangeHandler={(e)=>onChangeMaxValHandler(e)} />
                    </div>
                    <div className="counterz__row">
                        <p className="counterz__text">start value</p>
                        <Input className={classNameStartVal} value={String(startValue)} onChangeHandler={(e)=>onChangeStartValHandler(e)} />
                    </div>
                </div>
                <div className="counterz__bottom">
                    <Button disabled={disabledSet} onclickHandler={setHandler} title={'set'}/>
                </div>
            </div>
        </div>
    );
}