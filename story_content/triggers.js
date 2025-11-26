function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5rnvSEA6AIn":
        Script1();
        break;
      case "6k6OAWDnRxi":
        Script2();
        break;
      case "6RtfY7HvAAm":
        Script3();
        break;
      case "6it9AHCwgYJ":
        Script4();
        break;
      case "5bvsWh2RtJw":
        Script5();
        break;
      case "6Ioy6QPm9tK":
        Script6();
        break;
      case "6LckVoJbQV1":
        Script7();
        break;
      case "6Zo1l08Koem":
        Script8();
        break;
      case "6qHsyV0wCgL":
        Script9();
        break;
      case "6qq0BsKwTb8":
        Script10();
        break;
      case "6mwsQ3cEPZe":
        Script11();
        break;
      case "62iCZZlVT7Z":
        Script12();
        break;
      case "5zjHAkCnZKH":
        Script13();
        break;
      case "6Kj9KyxQGOP":
        Script14();
        break;
      case "5vX0LV6WZfG":
        Script15();
        break;
      case "6rBHtPjI3qH":
        Script16();
        break;
      case "64Ks7iYL2SJ":
        Script17();
        break;
      case "5eok1Z74AZr":
        Script18();
        break;
      case "6D9jBYK3lRJ":
        Script19();
        break;
      case "5hThZQLNzqY":
        Script20();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('6T1SMhLqXG0');
const duration = 500;
const easing = 'ease-out';
const id = '6JxnEgkx3Y8';
const shrinkAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6T1SMhLqXG0');
const duration = 500;
const easing = 'ease-out';
const id = '6JxnEgkx3Y8_reverse';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6Pee9YMT8in');
const duration = 500;
const easing = 'ease-out';
const id = '5WrPYSHG8XV';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('6Pee9YMT8in');
const duration = 500;
const easing = 'ease-out';
const id = '5WrPYSHG8XV_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('6ckD3xxM8UG');
const duration = 500;
const easing = 'ease-out';
const id = '5YwjtCtuWQ2';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6ckD3xxM8UG');
const duration = 500;
const easing = 'ease-out';
const id = '5YwjtCtuWQ2_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('5i63S0t9g4v');
const duration = 500;
const easing = 'ease-out';
const id = '6oCBozaNVYF';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('5i63S0t9g4v');
const duration = 500;
const easing = 'ease-out';
const id = '6oCBozaNVYF_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script9 = function()
{
  const target = object('6lRjXlKP7wV');
const duration = 500;
const easing = 'ease-out';
const id = '6AdpaMeCbWN';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script10 = function()
{
  const target = object('6lRjXlKP7wV');
const duration = 500;
const easing = 'ease-out';
const id = '6AdpaMeCbWN_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script11 = function()
{
  const target = object('6Yo7uqvz4rc');
const duration = 500;
const easing = 'ease-out';
const id = '5mYfh69SC3e';
const shrinkAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script12 = function()
{
  const target = object('6Yo7uqvz4rc');
const duration = 500;
const easing = 'ease-out';
const id = '5mYfh69SC3e_reverse';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script13 = function()
{
  const target = object('6VjcSmJ3vpg');
const duration = 500;
const easing = 'ease-out';
const id = '5ZjaJXNiYjD';
const shrinkAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script14 = function()
{
  const target = object('6VjcSmJ3vpg');
const duration = 500;
const easing = 'ease-out';
const id = '5ZjaJXNiYjD_reverse';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script15 = function()
{
  const target = object('5becFzgXWyU');
const duration = 500;
const easing = 'ease-out';
const id = '5mYfh69SC3e';
const shrinkAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script16 = function()
{
  const target = object('5becFzgXWyU');
const duration = 500;
const easing = 'ease-out';
const id = '5mYfh69SC3e_reverse';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script17 = function()
{
  const target = object('6JCPQBZjKiG');
const duration = 500;
const easing = 'ease-out';
const id = '5ZjaJXNiYjD';
const shrinkAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script18 = function()
{
  const target = object('6JCPQBZjKiG');
const duration = 500;
const easing = 'ease-out';
const id = '5ZjaJXNiYjD_reverse';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script19 = function()
{
  const target = object('6OFjZYVUAnS');
const duration = 500;
const easing = 'ease-out';
const id = '6m1DJa5E5j4';
const shrinkAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script20 = function()
{
  const target = object('6OFjZYVUAnS');
const duration = 500;
const easing = 'ease-out';
const id = '6m1DJa5E5j4_reverse';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
