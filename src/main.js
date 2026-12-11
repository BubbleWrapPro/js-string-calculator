export function add(numbers) {
    let sum = 0
    let delimiter = /,|\r?\n/

    if (numbers.startsWith('//')) {
        const delimiterEnd = numbers.indexOf('\n')
        if (delimiterEnd === -1) {
            throw new Error('Custom delimiter must be followed by a newline')
        }

        // The text between // and the newline contains the custom delimiters.
        const delimiterDeclaration = numbers.slice(2, delimiterEnd).replace(/\r$/, '')
        let delimiters
        if (delimiterDeclaration.startsWith('[')) {
            // Extract each complete [delimiter] group and reject any leftover text.
            const delimiterMatches = delimiterDeclaration.match(/\[[^\[\]]+\]/g) || []
            // Ensure the matches cover the whole declaration and that they are closed.
            if (delimiterMatches.join('') !== delimiterDeclaration) {
                throw new Error('Invalid custom delimiter')
            }
            // Remove the brackets to get the actual delimiter strings.
            delimiters = delimiterMatches.map(value => value.slice(1, -1))
        } else {
            // A declaration without brackets defines a single delimiter.
            delimiters = [delimiterDeclaration]
        }

        // No delimiter or lonely brackets are not valid delimiters
        if (delimiters.some(value => value === '' || value.includes('[') || value.includes(']'))) {
            throw new Error('Invalid custom delimiter')
        }

        // Escape regex characters so custom delimiters are matched literally.
        const escapedDelimiters = delimiters
            .sort((left, right) => right.length - left.length)
            .map(value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        delimiter = new RegExp(escapedDelimiters.join('|'))

        // Remove the header before splitting the remaining numbers.
        numbers = numbers.slice(delimiterEnd + 1)
    }

    const negativeNumbers = []
    numbers.split(delimiter).forEach(number => {
        const convertedNumber = Number(number)
        if (convertedNumber < 0) {
            negativeNumbers.push(convertedNumber)
        } else if (convertedNumber < 1000) {
            sum += convertedNumber
        }
    })

    if (negativeNumbers.length > 0) {
        throw new Error(`Negatives not allowed: ${negativeNumbers.join(', ')}`)
    }

    return sum
}