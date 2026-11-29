function getRowCol(cellStr) {
    if(cellStr === "A1"){
        return[0,0]
    }else if(cellStr === "A2"){
        return[1,0]
    }else if(cellStr === "A3"){
        return[2,0]
    }else if(cellStr === "B1"){
        return[0,1]
    }else if(cellStr === "B2"){
        return[1,1]
    }else if(cellStr === "B3"){
        return[2,1]
    }else if(cellStr === "C1"){
        return[0,2]
    }else if(cellStr === "C2"){
        return[1,2]
    }else if(cellStr === "C3"){
        return[2,2]
    }
}

