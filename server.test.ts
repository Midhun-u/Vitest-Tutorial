import { email, fetchData, hobbies, sum, throwError, value } from "./server"
import { describe, expect, test } from 'vitest'

describe("Test cases for sum function", () => {

    test("Returns sum of 1 and 2 ", () => {
        expect(sum(1, 2)).toBe(3)
    })

    test("Returns sum of 10 and 20", () => {
        expect(sum(10, 20)).toBe(30)
    })

    test("Returns sum of 0.2 and 0.3", () => {
        expect(sum(0.2, 0.3)).toBeCloseTo(0.5)
    })

})

describe("Test cases for value", () => {
    test("Checking value is defined", () => {
        expect(value).toBeDefined()
    })
})

describe("Test cases for hobbies", () => {

    test("Check hobbies array is correct", () => {
        expect(hobbies).toStrictEqual(["Coding", "Gaming", "Something"])
    })

    test("Check if coding contains in hobbies", () => {
        expect(hobbies).toContain("Coding")
    })

    test("Check if hobbies array has correct length", () => {
        expect(hobbies).toHaveLength(3)
    })

})

describe("Test cases for email", () => {

    test("Check if email is valid", () => {
        expect(email).toMatch(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
    })

})

describe("Test cases for API", () => {

    test("Check API data", async () => {

        const data = await fetchData()

        expect(data).toHaveProperty("userId")
        expect(data).toHaveProperty("id")
        expect(data).toHaveProperty("completed")
        expect(data).toHaveProperty("title")
    })

})

describe("Test cases for throwError function" , () => {
    test("Checking if the throw function throws error" , () => {
        expect(() => throwError()).toThrow()
    })
})