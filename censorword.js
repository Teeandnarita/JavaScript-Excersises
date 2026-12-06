function censorWord(sentence, word) {
    let lastword = sentence[sentence.length - 1]
    console.log(lastword)
    sentence = sentence.substring(0, sentence.length - 1)
    let cut = sentence.split(" ")
    for(i in cut){
        if(cut[i] == word){
            cut[i] = "*".repeat(word.length)
            console.log(cut[i])
        }
    }
    return cut.join(" ") + lastword
}
