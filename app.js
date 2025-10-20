const quotes = [
{
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
},
{
    text: "It always seems impossible until it’s done.",
    author: "Nelson Mandela"
},
{
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein"
},
{
    text: "Don’t let yesterday take up too much of today.",
    author: "Will Rogers"
},
{
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
},
{
    text: "Success is not how high you have climbed, but how you make a positive difference to the world.",
    author: "Roy T. Bennett"
},
{
    text: `"Hard work beats talent when talent doesn’t work hard."`,
    author: "Tim Notke"
},
{
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
},
{
    text: "Everything you can imagine is real.",
    author: "Pablo Picasso"
},
{
    text: "Act as if what you do makes a difference. It does.",
    author: "William James"
},
{
    text: "If you want to lift yourself up, lift up someone else.",
    author: "Booker T. Washington"
},
{
    text: "Opportunities don't happen, you create them.",
    author: "Chris Grosser"
},
{
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
},
{
    text: "Quality means doing it right when no one is looking.",
    author: "Henry Ford"
},
{
    text: "Whether you think you can or you think you can’t, you’re right.",
    author: "Henry Ford"
}
];

const quoteBtn = document.getElementById('get-quote-btn')
const quoteContent = document.getElementById('quote-content')
const authorName = document.getElementById('author-name')

let lastIdx = -1 
function getQuote(arr) {
    let randomIdx 
    do {
        randomIdx = Math.floor(Math.random() * arr.length)
    } while (lastIdx === randomIdx)
    lastIdx = randomIdx;    
    return arr[randomIdx]
}

quoteBtn.addEventListener('click' , () => {
    quoteContent.classList.remove('fade');
    authorName.classList.remove('fade');
    setTimeout(() => {
        const quote = getQuote(quotes);
        quoteContent.textContent = quote.text;
        authorName.textContent = `-- ${quote.author} --`;

        quoteContent.classList.add('fade');
        authorName.classList.add('fade');
    }, 50)
});

