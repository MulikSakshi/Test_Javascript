function createSlug(){
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g,"")
        .trim()
        .replace(/\s+/g, "-")
}
let str = "Learn Javascript in 30 days!"
console.log(createSlug(str))