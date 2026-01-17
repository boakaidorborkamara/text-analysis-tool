let text_input = document.getElementById("textInput");
let analyze_btn = document.getElementById("analyzeBtn");
let clear_btn = document.getElementById("clearBtn");



// This function accepts a text content, analyze the content and return an object containing the analysis result 
const analyzeTextContent = (text_content)=>{
    console.log("analyzing text content...", text_content);

    let errors = validateTextInput(text_content);
    if(errors){
        displayErrorMsg(errors);
        return;
    }

    let results = {};

    results.word_count = getWordCount(text_content);
    results.character_count_with_spaces = getCharacterCountWithSpaces(text_content);
    results.character_count_without_spaces = getCharacterCountWithoutSpaces(text_content);
    results.longest_word = getLongestWord(text_content);
    results.shortest_word = getShortesWord(text_content);
    
    console.log(results);
    return results;
};

//accepts a text content, count the amount of words in the text content and return the result
function getWordCount(text_content){
    // remove all puntuation from text_content 
    let cleaned_text = removePuntuations(text_content);

    let content_array = cleaned_text.trim().split(" ");

    return content_array.length;
};

//accepts a text content, count the amount of characters in the text content with spaces included in the count, and return the result
function getCharacterCountWithSpaces(text_content){
    return text_content.length; 
};

//accepts a text content, count the amount of characters in the text content excluding spaces, and return the result
function getCharacterCountWithoutSpaces(text_content){
    let cleaned_text = removePuntuations(text_content);
    return cleaned_text.split(" ").join("").length;
};

// accepts a text content and return the longest word and the amount it is
function getLongestWord(text_content){
    let cleaned_text = removePuntuations(text_content);

    // change string to array 
    let content_array = cleaned_text.split(" ");

    // set the first word in the array as the longest word from the beginning 
    let longest_word = {actual_word:content_array[0], char_count:content_array[0].length};

    // check for the longest word by comparing existing longest word to other words in the array  and update detail if  a new long word is found 
    content_array.forEach(word => {
        if(word.length > longest_word.char_count){

            // update longest_word if a new word is longer than the exsiting long word 
            longest_word.actual_word = word;
            longest_word.char_count = word.length;
        }
    });


    return longest_word;

}


// accepts a text content and return the shortest word and the amount it is
function getShortesWord(text_content){
    let cleaned_text = removePuntuations(text_content);
    let content_array = cleaned_text.split("");

      // set the first word in the array as the longest word from the beginning 
    let shortest_word = {actual_word:content_array[0], char_count:content_array[0].length};

    // check for the shortest word by comparing existing shortest word to other words in the array  and update detail if  a new short word is found 
    content_array.forEach(word => {
        if(word.length < shortest_word.char_count){

            // update longest_word if a new word is longer than the exsiting long word 
            shortest_word.actual_word = word;
            shortest_word.char_count = word.length;
        }
    });

    return shortest_word;
}

function getSentenceCount(text_content){
    
}


//HELPER METHOD
//accepts a text content and remove all puntuation marks
function removePuntuations(text_content){
    return text_content.replace(/[^\w\s]/g, '');
};

function validateTextInput(value){
    if(value.trim().length === 0){
        return "Add atleast one sentence to analyze!";
    }
}

function displayErrorMsg(err_msg){
    alert(err_msg);
}



analyze_btn.addEventListener("click", (e)=>{
    console.log(e.target);

    analyzeTextContent(text_input.value);
});