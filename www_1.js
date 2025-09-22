const http = require("http");
const dateEt = require("./Src/dateTimeET");
const pageHead = '<!DOCTYPE html><html lang="et"><head><meta charset="uft-8"><title>Veebiproge</title></head><body>'
const pageBody = '<h1>minu veeb</h1><p>Siin on <a href="https://www.tlu.ee">Tallinna Ülikooli kodilehekülg</a> muide</p><p>See on mu uus veebilehekülg!!!</p><p>Olen Marko ja elan Kiilis</p>';
const pageFoot = '</body></html>';

http.createServer(function(req, res){
	res.writeHead(200, {"Content-type": "text/html"})
	//res.write("Ongi nii!");
	res.write(pageHead);
	res.write(pageBody);
	res.write("<p>Täna on " + dateEt.weekDay() + ".</p>");
	res.write(pageFoot);
	return res.end();
}).listen(5112);

//<ol>
	//<li>Vanasõna</li>
//</ol>