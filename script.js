const makeChange = (c) => {
  // your name here 
	let q=math.floor(c/25);
	c=c%25;
	let d=math.floor(c/10);
	c=c%10;
	let n=math.floor(c/5);
	c=c%5;
	let p=c;

	return {"q":q,"d":d,"n":n,"p":p};
	
};

// Do not the change the code below
const c = prompt("Enter c: ");
alert(JSON.stringify(makeChange(c)));
