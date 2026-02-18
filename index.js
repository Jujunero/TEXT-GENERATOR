let texts = document.getElementById("generate");
let generated = ['Life is a journey full of lessons, growth, and moments to cherish, captured beautifully in these inspiring quotes.',
'Inspirational Life Quotes',
'Life can only be understood backwards; but it must be lived forwards.— Søren Kierkegaard', 
'Not how long, but how well you have lived is the main thing. — Seneca',
'The quality of your life is directly related to how much uncertainty you can comfortably handle. Tony Robbins', 
'Life is what happens when you are busy making other plans.” — John Lennon', 
'Get busy living or get busy dying.— Stephen King',
'You only live once, but if you do it right, once is enough.” — Mae West',
'I don’t want to get to the end of my life and find that I lived just the length of it. I want to have lived the width of it as well. — Unknown', 
'Everyone wants to live on top of the mountain, but all the happiness and growth occurs while you’re climbing it.” — Unknown',
'Life is not a problem to be solved, but a reality to be experienced.” — Soren Kierkegaard',
'The realization that life is absurd cannot be an end, but only a beginning.” — Albert Camus',
'Practical and Motivational Quotes',
'If you want to live a happy life, tie it to a goal, not to people or things.” — Albert Einstein', 
'Never let the fear of striking out keep you from playing the game.” — Babe Ruth',
'Our prime purpose in this life is to help others. And if you can’t help them, at least don’t hurt them.Dalai Lama',
'Life is a series of natural and spontaneous changes. Don’t resist them—that only creates sorrow. Let reality be reality. Let things flow naturally forward however they like. — Lao Tzu',


]
let output = document.getElementById("text");
texts.addEventListener("click", function() {
    output.textContent = generated[Math.floor(Math.random() * generated.length)];
    console.log(output.textContent);

})