import './App.css';
import {useEffect} from "react";
import {Counter} from "./components/Counter.tsx";
import {Settings} from "./components/Settings.tsx";
import {useAppSelector} from "./common/hooks/useAppSelector.ts";
import {useAppDispatch} from "./common/hooks/useAppDispatch.ts";
import {changeCountAC, changeMaxValueAC, changeStartValueAC} from "./app/app-reducer.ts";
import {restoreState} from "./common/localStorage.ts";
import {
    selectCount,
    selectLocalStorageNameCount,
    selectLocalStorageNameMaxValue, selectLocalStorageNameStartValue,
    selectMaxValue,
    selectStartValue
} from "./app/app-selectors.ts";

export const App = () => {
    const localStorageNameCount = useAppSelector(selectLocalStorageNameCount); // название ключа для значения - count
    const localStorageNameMaxValue = useAppSelector(selectLocalStorageNameMaxValue); // название ключа для значения - maxValue
    const localStorageNameStartValue = useAppSelector(selectLocalStorageNameStartValue); // название ключа для значения - startValue

    const count = useAppSelector(selectCount); // главное число
    const startValue = useAppSelector(selectStartValue); // стартовое число
    const maxValue = useAppSelector(selectMaxValue); // максимальное число

    const dispatch = useAppDispatch();

    /**
     * При загрузке приложения, забираем данные из localStorage и запихиваем их по местам
     */
    useEffect(()=>{
        dispatch(changeCountAC({count: restoreState<number>(localStorageNameCount, count)}))
        dispatch(changeMaxValueAC({maxValue: restoreState<number>(localStorageNameMaxValue, maxValue)}))
        dispatch(changeStartValueAC({startValue: restoreState<number>(localStorageNameStartValue, startValue)}))
    }, [])
    //-----------------------------------------

    return (
        <div className="app">

            <div className="app__wrapper">
                <Counter/>
                <Settings/>
            </div>

        </div>
    )
}