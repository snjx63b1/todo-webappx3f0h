import {useEffect, useState } from "react"
export function useStorage(key, initValue) {
    const [value, setValue ] = useState(() => {
        try{
            const stored = localStorage.getItem(key)
            return stored ? JSON.parse(stored) : initValue
        } catch {
            return initValue
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } 
        catch {     

        } 
    }, [key, value])

    return [value, setValue]
}