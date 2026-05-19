if (!Set.prototype.difference) {
    Set.prototype.difference = function(other) {
        const result = new Set();

        for (const value of this) {
            if (!other.has(value)) {
                result.add(value);
            }
        }

        return result;
    };
}

if (!Array.prototype.toSorted) {
    Array.prototype.toSorted = function(compareFn) {
        const result = [...this];

        result.sort(compareFn);

        return result;
    };
}
