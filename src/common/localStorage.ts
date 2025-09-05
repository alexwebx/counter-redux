/**
 * Сохранение данных в localStorage
 * @param key - ключ
 * @param state - значение
 */
export function saveState<T>(key: string, state: T) {
    const stateAsString = JSON.stringify(state)
    localStorage.setItem(key, stateAsString)
}
//-----------------------------------------

/**
 * Восстановление сохранённых данных из localStorage
 * @param key - ключ
 * @param defaultState - значение по умолчанию
 */
export function restoreState<T>(key: string, defaultState: T) {
    let state = defaultState
    const stateAsString = localStorage.getItem(key)
    if (stateAsString !== null) state = JSON.parse(stateAsString) as T
    return state
}
//-----------------------------------------