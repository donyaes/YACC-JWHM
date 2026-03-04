// Declaring global variables that are being used in functions Hint_Box_Text() and Close_Screen()
var Hint_Text = document.getElementById("Hint_Text");
var Hint_Box = document.getElementById('Hint_Box');
let Player_Count = 0;
let points = 0;

// Declaring global sound variables
var Background_Theme_Music = new Audio('sounds/Jeopardy_Theme.mp3');
var Title_Screen_Theme_Music = new Audio('sounds/Jeopardy_Theme_Rock.mp3');
var Correct_Sound = new Audio('sounds/Correct_Answer.mp3');
var Wrong_Sound = new Audio('sounds/Wrong_Answer.mp3');
 

// Declaring global arrays that the function Hint_Box_Text() to change the on screen text
Hints_200 = ["One of the most influential women doing the civil rights movment and has the nicknames 'the first lady of civil rights' and 'the mother of the freedom movement", "One of the pioneers for the Universal Declaration of Human Rights and the longest serving first lady", "Mathematicion and physicist who played a crucial role into getting the first US crew into space", "Jazz singer known as the 'Queen of Jazz'", "The first women's rights convention here in New York"];
Answers_200 = ["Rosa Parks", "Eleanor Roosevelt", "Kathrine Johnson", "Ella Fitzgerald", "Seneca Falls Convention"];
Hints_400 = ["American abolitionist and the leader of the Underground railroad", "Known for her beauty and your alliance and romance with Julius Ceasar and Mark Antony", "World's first computer programmer", "Singer holds the record for the most top 10 country albums at 41", "First place to celebrate Women's History Month in 1909"];
Answers_400 = ["Harriet Tubman", "Cleopatra", "Ada lovelace", "Dolly Parton", "NYC"];
Hints_600 = ["15 year old girl who got arrested in Montgomery, Alabama for not giving up her seat on the bus", "Mexican painter known for her deeply personal and unique style of her portraits", "First and only women to be named a distinguished fellow of the British Computer Society", "First women to get an Oscar, grammy, BAFTA, and Golden Glob in the same year", "An engineer who finished the building of the Broolyn Bridge after her husband became ill"];
Answers_600 = ["Cludette Colvin", "Frida Kahlo", "Grace Hopper", "Lady Gaga", "Emily Roebling "];
Hints_800 = ["Owner of the one of the world's greatest racehorses Secretariat", "Seen as the 'Founding Mother' of Maryland", "Discovered the Double Helix structure of DNA", "Holds the record for the most grammy winds of all time at 35", "First woman to get her medical degree in the US and opened New York Infirmary for Women and Children "];
Answers_800 = ["Penny Chenery", "Margaret Brent", "Rosalind Franklin", "Beyonce", "Elizabeth Blackwell"];
Hints_1000 = ["First Black Child to enter an all-white school in the south", "Nicknamed 'The made of Orleans' after leading the french army to victory in 1429", "first game designer and creator of Monoploy", "Holds the record for the most #1 hits by a female rapper annd all tracks on her album go platinum", "First higher education collegein NY for women in 1861"]
Answers_1000 = ["Rudy Bridges", "Joan of arc", "Elizabeth Maggie", "Cardi B", "Vassar College"] 

// Array of icons that the computer chooses at random when a player node is cloned
const Player_Icons_List = ["icons/cow_1.png", "icons/cow_2.png", "icons/cow_3.png", "icons/cow_4.png", "icons/cow_5.png", "icons/cow_6.png", "icons/cow_7.png"];

window.onload = function() {
    Title_Screen_Theme_Music.loop = true;
    Title_Screen_Theme_Music.volume = 0.5;
    Title_Screen_Theme_Music.currentTime = 0;
    Title_Screen_Theme_Music.play();
}
// Chooses a random icon for each player so every player has a unique icon 
// that they host and players do not confuse themselves for another player and points are properly allocated
function Get_Random() {
    const random_index = Math.floor(Math.random() * Player_Icons_List.length);
// Once an icon is selected, it is removed from the array so 
// it's not selected again as a fool proof way to make sure that the same icon is not selected
    if(Player_Icons_List.length > 0){
        selected_image = Player_Icons_List.splice (random_index,1);  
        return selected_image;
    } else {
        Get_Random();
    }

}

//  Changes the text of the hint box that was selected so the user knows that the hint was already played
document.querySelectorAll(".container").forEach(function(container) {
  container.addEventListener("click", function(event) {
    event.target.closest(".money").style.backgroundColor = "#020991";
    const h2 = event.target.closest(".money").querySelector("h2");
    if(h2){
        h2.style.color = "#818181";
    }
  });
});


// Functions changes the text for the questions and plays the background musics and the sounds for correct or right answer
function Hint_Box_Text(Hint_Number, Answer_Number, Category_Number, Point_Amount) {
    Hint_Text.textContent = Hint_Number[Category_Number].toUpperCase();
    Hint_Box.classList.toggle("show");
    points = Point_Amount;
    Background_Theme_Music.loop = true;
    Background_Theme_Music.volume = 0.5;
    Background_Theme_Music.currentTime = 0;
    Background_Theme_Music.play();
    
function Correct_Answer() {
            Background_Theme_Music.pause();
            Correct_Sound.play();
            Correct_Sound.volume = 0.5;
            Hint_Text.textContent = Answer_Number[Category_Number].toUpperCase();  
}
    document.addEventListener("keydown", function(event) {
        if(event.keycode === 32 || event.key === " " || event.key === "c"){
          Hint_Text.textContent = Answer_Number[Category_Number].toUpperCase();  
        }
        
    });
    document.addEventListener("keydown", function(event) {
        if(event.keycode === 67 || event.key === "c"){
            Background_Theme_Music.pause();
            Correct_Sound.play();
            Correct_Sound.volume = 0.5;
        }
    });
    document.addEventListener("keydown", function(event) {
        if(event.keycode === 66 || event.key === "b"){
            Background_Theme_Music.pause();
            Wrong_Sound.play();
            Wrong_Sound.volume = 0.5;
        }
    });
     document.addEventListener("keydown", function(event) {
        if(event.keycode === 77 || event.key === "m"){
            Background_Theme_Music.play();
        }
    });

    // Player 1
    document.addEventListener("keydown", function(event) {
        if(event.keycode === 49 || event.key === "1"){
            Player_1 = document.getElementById('Player_1_Card');
            Points_Holder = points;
            Correct_Answer();
            if (event.repeat) return;
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                if (!imageElement.src.includes("_correct.png")){
                  imageElement.src = imageElement.src.replace(".png", "_correct.png");  
                }
                
            }
            const Point_Counter = Player_1.querySelector('.Point_Text');
            let score = parseInt(Point_Counter.innerText);
            score += points;
            Point_Counter.innerText = score;
            points = 0;
        }
    });
    document.addEventListener("keyup", function(event) {
        if(event.keycode === 49 || event.key === "1"){
            Player_1 = document.getElementById('Player_1_Card');
            const imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                imageElement.src = imageElement.src.replace("_correct.png", ".png");
            }
        }
    });

    // Player 2
        document.addEventListener("keydown", function(event) {
        if(event.keycode === 50 || event.key === "2"){
            Player_1 = document.getElementById('Player_2_Card');
            Correct_Answer();
            if (event.repeat) { return }
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                   if (!imageElement.src.includes("_correct.png")){
                  imageElement.src = imageElement.src.replace(".png", "_correct.png");  
                }
            }
            const Point_Counter = Player_1.querySelector('.Point_Text');
            let score = parseInt(Point_Counter.innerText);
            score += points;
            Point_Counter.innerText = score;
            points = 0;
        }
    });
    document.addEventListener("keyup", function(event) {
        if(event.keycode === 50 || event.key === "2"){
            Player_1 = document.getElementById('Player_2_Card');
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                imageElement.src = imageElement.src.replace("_correct.png", ".png");
            }
        }
    });

        // Player 3
        document.addEventListener("keydown", function(event) {
        if(event.keycode === 51 || event.key === "3"){
            Player_1 = document.getElementById('Player_3_Card');
            Correct_Answer();
            if (event.repeat) { return }
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                if (!imageElement.src.includes("_correct.png")){
                  imageElement.src = imageElement.src.replace(".png", "_correct.png");  
                }

            }
            const Point_Counter = Player_1.querySelector('.Point_Text');
            let score = parseInt(Point_Counter.innerText);
            score += points;
            Point_Counter.innerText = score;
            points = 0;
        }
    });
    document.addEventListener("keyup", function(event) {
        if(event.keycode === 51 || event.key === "3"){
            Player_1 = document.getElementById('Player_3_Card');
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                imageElement.src = imageElement.src.replace("_correct.png", ".png");
            }
        }
    });

// Player 4
        document.addEventListener("keydown", function(event) {
        if(event.keycode === 52 || event.key === "4"){
            Player_1 = document.getElementById('Player_4_Card');
            Correct_Answer();
            if (event.repeat) { return }
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                if (!imageElement.src.includes("_correct.png")){
                  imageElement.src = imageElement.src.replace(".png", "_correct.png");  
                }
            }
            const Point_Counter = Player_1.querySelector('.Point_Text');
            let score = parseInt(Point_Counter.innerText);
            score += points;
            Point_Counter.innerText = score;
            points = 0;
        }
    });
    document.addEventListener("keyup", function(event) {
        if(event.keycode === 52 || event.key === "4"){
            Player_1 = document.getElementById('Player_4_Card');
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                imageElement.src = imageElement.src.replace("_correct.png", ".png");
            }
        }
    });

        // Player 5
        document.addEventListener("keydown", function(event) {
        if(event.key === 53 || event.key === "5"){
            Player_1 = document.getElementById('Player_5_Card');
            Correct_Answer();
            if (event.repeat) { return }
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                   if (!imageElement.src.includes("_correct.png")){
                  imageElement.src = imageElement.src.replace(".png", "_correct.png");  
                }
            }
            const Point_Counter = Player_1.querySelector('.Point_Text');
            let score = parseInt(Point_Counter.innerText);
            score += points;
            Point_Counter.innerText = score;
            points = 0;
        }
    });
    document.addEventListener("keyup", function(event) {
        if(event.key === 53 || event.key === "5"){
            Player_1 = document.getElementById('Player_5_Card');
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                imageElement.src = imageElement.src.replace("_correct.png", ".png");
            }
        }
    });

        // Player 6
        document.addEventListener("keydown", function(event) {
        if(event.key === 54 || event.key === "6"){
            Player_1 = document.getElementById('Player_6_Card');
            Correct_Answer();
            if (event.repeat) { return }
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                if (!imageElement.src.includes("_correct.png")){
                  imageElement.src = imageElement.src.replace(".png", "_correct.png");  
                }

            }
            const Point_Counter = Player_1.querySelector('.Point_Text');
            let score = parseInt(Point_Counter.innerText);
            score += points;
            Point_Counter.innerText = score;
            points = 0;
        }
    });
    document.addEventListener("keyup", function(event) {
        if(event.key === 54 || event.key === "6"){
            Player_1 = document.getElementById('Player_6_Card');
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                imageElement.src = imageElement.src.replace("_correct.png", ".png");
            }
        }
    });

// Player 7
        document.addEventListener("keydown", function(event) {
        if(event.key === 55 || event.key === "7"){
            Player_1 = document.getElementById('Player_7_Card');
            Correct_Answer();
            if (event.repeat) { return }
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                if (!imageElement.src.includes("_correct.png")){
                  imageElement.src = imageElement.src.replace(".png", "_correct.png");  
                }
            }
            const Point_Counter = Player_1.querySelector('.Point_Text');
            let score = parseInt(Point_Counter.innerText);
            score += points;
            Point_Counter.innerText = score;
            points = 0;
        }
    });
    document.addEventListener("keyup", function(event) {
        if(event.key === 55 || event.key === "7"){
            Player_1 = document.getElementById('Player_7_Card');
            var imageElement = Player_1.querySelector('img'); 
            if (imageElement) {
                imageElement.src = imageElement.src.replace("_correct.png", ".png");
            }
        }
    });

}
// Close the Hint Box
function Close_Hint() {
    Hint_Box.classList.toggle("show");
    Correct_Sound.pause();
}

// Display the Start Menu
function Menu_Start() {
    var Start_Menu_text = document.getElementById('Title_Screen_Text');
    var Player_Menu = document.getElementById('Player_Menu')
    Start_Menu_text.classList.toggle("Show_No_Animation");
    Player_Menu.classList.toggle("Show_No_Animation");
}

// Number of players calculater 
function Total_Click(click) {
    const Total_Clicks = document.getElementById("Total_Clicks");
    const Sum_Value = parseInt(Total_Clicks.innerText) + click;
    Total_Clicks.innerText = Sum_Value;

    if(Sum_Value < 0) {
        Total_Clicks.innerText = 0;
    } else if (Sum_Value > 7) {
        Total_Clicks.innerText = 7;
        Sum_Value = 7;

    }

    Player_Count = Sum_Value;
}

// Close the Start menue and adds the player icons at the bottom of the screen
function Close_Screen() {
    Title_Screen_Theme_Music.pause();
    document.getElementById('Title_Screen').classList.toggle("hidden");
    const Player_Card_Holder = document.getElementById('Player_Card_Container');
    const template = document.getElementById('Player_Card_Template');
    const Template_ID = template.id;

    template.removeAttribute('id');

    for (let i = 0; i < Player_Count; i++ ){ 
        let num = i + 1;
        const content = template.content.cloneNode(true);
        template.id = Template_ID;
        const Player_Icon = content.querySelector('.Player_Icon');
        const Player_Number = content.querySelector('.Player_Name');
        const Point_Counter = content.querySelector('.Point_Text');
        
        const Player_Card = content.querySelector(".Player_Card");

        Player_Card.id = 'Player_' + num.toString() + '_Card';
        Point_Counter.id = 'Player_' + num.toString() + '_Score';
        if(Player_Icon){
            Player_Icon.src = Get_Random();
        }
        if(Player_Number) {
            let num = i + 1;
            Player_Number.innerText = 'Player ' + num.toString();
        }
        if(Point_Counter) {
            Point_Counter.innerText = '0';
        }

        Player_Card_Holder.appendChild(content);
    }
}
