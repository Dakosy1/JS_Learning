const licence = ['car', 'truck'];

export function needsLicense(kind) {
    if (kind === 'car' || kind === 'truck') {
        return true;
    } else {
        return false;
    }
}

console.log(needsLicense('car')); // true
console.log(needsLicense('truck')); // true
console.log(needsLicense('bike')); // false




