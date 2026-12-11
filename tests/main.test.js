import { expect, test } from 'vitest'
import { add } from '../src/main.js'

test('1. return 0 for an empty string', () => {
    expect(add('')).toBe(0)
})

test('1. return the number for a string containing one number', () => {
    expect(add('1')).toBe(1)
})

test('1. return the sum for a string containing two numbers', () => {
    expect(add('1,2')).toBe(3)
})

test('2. return the sum for a string containing more than two numbers', () => {
    expect(add('1,2,8,4,65,9,7,52,0')).toBe(148)
})

test('3. return the sum when numbers are separated by a newline or comma', () => {
    expect(add('1\n2,3')).toBe(6)
})

test('3. return the number even if a comma AND a newline are side by side', () => {
    expect(add('1\n,')).toBe(1)
})



test('4. return the sum when a custom delimiter is defined', () => {
    expect(add('//;\n1;2')).toBe(3)
})

test('4. reject square brackets and nothing as custom delimiters', () => {
    expect(() => add('//[\n1[2')).toThrow()
    expect(() => add('//]\n1]2')).toThrow()
    expect(() => add('//\n1]2')).toThrow()
})

test('5. throw error when there is a negative number', () =>{
    expect(() => add('1,-3')).toThrow()
    expect(() => add('//;\n1;-3')).toThrow()
})

test('6. include all negative numbers in the error message', () => {
    expect(() => add('1,-2,3,-4')).toThrow('Negatives not allowed: -2, -4')
})

test('7. ignore numbers greater than 1000', () => {
    expect(add('10,200,3000,4')).toBe(214)
})

test('8. support custom delimiters containing multiple characters', () => {
    expect(add('//[***]\n1***2***3')).toBe(6)
})

test('9. support multiple custom delimiters', () => {
    expect(add('//[*][%]\n1*2%3')).toBe(6)
    expect(add('//[ff][%%%]\n1ff2%%%3')).toBe(6)
})

test('10. final test', () => {
    expect(add('//[**][%%]\n1**2%%3')).toBe(6)
})