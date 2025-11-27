export function sum(a: number, b: number): number{

    return a + b

}

export const value = 10

export const hobbies = ["Coding" , "Gaming", "Something"]

export const email = "example@example.example"

export async function fetchData(){

    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1")
    const data = await response.json()
    return data

}

export function throwError(){

    throw new Error("Just an error")

}