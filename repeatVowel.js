function repeatVowels(str) {
    var  vowels = ["a","e","i","o","u","A","E","I","O","U"]
    var strSplit = str.split("")
    
    var result = strSplit.map((text)=>{
        if (vowels.includes(text)){
            return text.repeat(2)
        }
        return text
    }).join("")

    return result
}
