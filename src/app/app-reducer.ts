import {createAction, createReducer} from "@reduxjs/toolkit";

type AppState = {
    count: number,
    startValue:number,
    maxValue: number,
    isChangeSettings: boolean,
    errorSettings: boolean,
    localStorageNameCount: string,
    localStorageNameMaxValue: string,
    localStorageNameStartValue: string,
}

/**
 * Входные данные
 */
const initialState: AppState = {
    count: 0 , // главное число
    startValue: 0, // стартовое число
    maxValue: 5, // максимальное число
    isChangeSettings: false, // Проверка, начали ли изменять настройки
    errorSettings: false, // Проверка на ошибки в настройках (Общие)
    localStorageNameCount : 'counterValue', // название ключа для значения - count
    localStorageNameMaxValue : 'counterMaxValue', // название ключа для значения - maxValue
    localStorageNameStartValue : 'counterStartValue', // название ключа для значения - startValue
}

export const changeCountAC = createAction<{ count: number }>('app/changeCount');
export const incrementCountAC = createAction('app/incrementCount');
export const resetCountAC = createAction('app/resetCount');
export const changeStartValueAC = createAction<{ startValue: number }>('app/changeStartValue');
export const changeMaxValueAC = createAction<{maxValue:number}>('app/changeMaxValue');
export const changeIsChangeSettingsAC = createAction<{isChangeSettings:boolean}>('app/changeIsChangeSettings');
export const changeErrorSettingsAC = createAction<{errorSettings:boolean}>('app/changeErrorSettings');


/**
 * Reducer для App
 */
export const appReducer = createReducer(initialState, builder => {
    builder
        .addCase(changeCountAC, (state, action) => {
            state.count = action.payload.count;
        })
        .addCase(incrementCountAC, (state) => {
            let newCount = state.count + 1;
            if(newCount <= state.maxValue){
                state.count = newCount;
            }
        })
        .addCase(resetCountAC, (state) => {
            state.count = state.startValue;
        })
        .addCase(changeStartValueAC, (state, action) => {
            state.startValue = action.payload.startValue;
        })
        .addCase(changeMaxValueAC, (state, action) => {
            state.maxValue = action.payload.maxValue;
        })
        .addCase(changeIsChangeSettingsAC, (state, action) => {
            state.isChangeSettings = action.payload.isChangeSettings;
        })
        .addCase(changeErrorSettingsAC, (state, action) => {
            state.errorSettings = action.payload.errorSettings;
        })
})