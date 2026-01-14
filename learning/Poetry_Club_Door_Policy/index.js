export function frontDoorResponse(line) {
  return line[0]
}

console.log(frontDoorResponse("Hello"))




export function frontDoorPassword(word) {
  return word[0].toUpperCase() + word.slice(1).toLowerCase()
}

console.log(frontDoorPassword("HElLo"))



export function backDoorResponse(line) {
    const trimmedLine = line.trim();
    return trimmedLine[trimmedLine.length - 1];
}

console.log(backDoorResponse("  Hello   "))





export function backDoorPassword(word) {
  throw new Error('Remove this line and implement the function');
}