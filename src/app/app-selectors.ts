/**
 * Селекторы для приложения
 */
import {RootState} from "./store.ts";


export const selectCount = (state:RootState): number => state.app.count
export const selectStartValue = (state:RootState): number => state.app.startValue
export const selectMaxValue = (state:RootState): number => state.app.maxValue
export const selectIsChangeSettings = (state:RootState): boolean => state.app.isChangeSettings
export const selectErrorSettings = (state:RootState): boolean => state.app.errorSettings
export const selectLocalStorageNameCount = (state:RootState): string => state.app.localStorageNameCount
export const selectLocalStorageNameMaxValue = (state:RootState): string => state.app.localStorageNameMaxValue
export const selectLocalStorageNameStartValue = (state:RootState): string => state.app.localStorageNameStartValue