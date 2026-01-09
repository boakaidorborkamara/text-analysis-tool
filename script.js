// - create a function called analynizetext that takes a string as input
// - the function should return an object with the following properties:
//   - wordCount: the total number of words in the string
//   - charCount, including spaces: the total number of characters in the string (including spaces)
//   - charCount, excluding spaces: the total number of characters in the string (excluding spaces)
//   - averageWordLength: the average length of the words in the string
//   - longestWord: the longest word in the string
//  - shortestWord: the shortest word in the string
//  - sentnceCount: the total number of sentences in the string
// - vowelCount: the total number of vowels in the string
// - consonantCount: the total number of consonants in the string
// - paragraphCount: the total number of paragraphs in the string

// This function accepts a text content, analyze the content and return an object containing the analysis result 
const analyzeTextContent = (text_content)=>{
    console.log("analyzing text content...");

    let results = {};

    results.word_count = getWordCount(text_content);
    results.character_count_with_spaces = getCharacterCountWithSpaces(text_content);
    results.character_count_without_spaces = getCharacterCountWithoutSpaces(text_content);
    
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


//accepts a text content and remove all puntuation marks
function removePuntuations(text_content){
    return text_content.replace(/[^\w\s]/g, '');
};


console.log(analyzeTextContent(("I am a boy.")));