function toNumberArray(input) {
  const source = typeof input === "string" ? input.split(",") : Array.isArray(input) ? input : [];

  return source.reduce((result, item) => {
    const cleanValue = String(item).trim();
    const numericValue = Number(cleanValue);

    if (cleanValue !== "" && !Number.isNaN(numericValue)) {
      result.push(numericValue);
    }

    return result;
  }, []);
}

console.log(toNumberArray("1, 2"));
console.log(toNumberArray(["1", "2"]));
console.log(toNumberArray(" 11,55,33   "));
console.log(toNumberArray(["0.2", "-11", "abc23"]));
