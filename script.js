let img = document.querySelector('.img');
let container = document.querySelector('.container');
function phones(phone) {
    img.src = phone;
}
function colors(color) {
    container.style.background = color ; 

} 

/*start X O */
let title = document.querySelector('.title');
let turn = 'x' ;
let sqaures = [];
function end(num1,num2,num3){
     title.innerHTML = `${sqaures[num1]} is the winner`;
        document.getElementById('item' +num1).style.background = '#000';
        document.getElementById('item' +num2).style.background = '#000';
        document.getElementById('item' +num3).style.background = '#000';

        setInterval(function(){ title.innerHTML += '.'},1000);
        setTimeout(function(){location.reload()},4000);
}
function winnner()
{
    for(let i = 1 ; i<10 ; i++)
    {
      sqaures[i] = document.getElementById('item' + i).innerHTML;
    }
    if(sqaures[1] == sqaures[2] && sqaures[2] == sqaures[3] && sqaures[1] != '' )
    {
       end(1,2,3);
    }
    else if(sqaures[4] == sqaures[5] && sqaures[5] == sqaures[6] && sqaures[5] != '' )
    {
        end(4,5,6);
    }
    else if(sqaures[7] == sqaures[8] && sqaures[8] == sqaures[9] && sqaures[8] != '' )
    {
        end(7,8,9);
    }


    else if(sqaures[1] == sqaures[4] && sqaures[4] == sqaures[7] && sqaures[1] != '' )
    {
        end(1,4,7);
    }
    else if(sqaures[2] == sqaures[5] && sqaures[5] == sqaures[8] && sqaures[5] != '' )
    {
        end(2,5,8);
    }
    else if(sqaures[3] == sqaures[6] && sqaures[6] == sqaures[9] && sqaures[6] != '' )
    {
        end(3,6,9);
    }


    else if(sqaures[1] == sqaures[5] && sqaures[5] == sqaures[9] && sqaures[5] != '' )
    {
        end(1,5,9);
    }
    else if(sqaures[3] == sqaures[5] && sqaures[5] == sqaures[7] && sqaures[5] != '' )
    {
        end(3,5,7);
    }
}
function game(id)
{
    let element = document.getElementById(id);
    if(turn === 'x' && element.innerHTML == '')
    {
        element.innerHTML = 'x';
        turn = 'o' ;
        title.innerHTML = 'o' ;
    }
    else if(turn === 'o' && element.innerHTML == '')
    {
        element.innerHTML = 'o' ;
        turn = 'x' ;
        title.innerHTML = 'x' ;
    }
    winnner();
}
/*end X O */

