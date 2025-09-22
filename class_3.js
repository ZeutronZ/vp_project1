const http = require("http");
const fs = require("fs");
const dateEt = require("./Src/dateTimeET");
const textRef = "txt/vanasonad.txt";
const pageHead = '<!DOCTYPE html><html lang="et"><head><meta charset="uft-8"><title>Veebiproge</title></head><body>'
const pageBody = '<h1>minu veeb</h1><p>Siin on <a href="https://www.tlu.ee">Tallinna Ülikooli kodilehekülg</a> muide</p><p>See on mu uus veebilehekülg!!!</p><p>Olen Marko ja elan Kiilis</p>';
const pageFoot = '</body></html>';

http.createServer(function(req, res){
	res.writeHead(200, {"Content-type": "text/html"});
	fs.readFile(textRef, "utf8", (err, data)=>{
		if(err){
			res.write(pageHead);
			res.write(pageBody);
			res.write("\n\t<p>Täna on " + dateEt.weekDay() + " " + dateEt.fullDate() + ".</p><p>Kahjuks tänaseks ühtki vanasõna välja pakkuda pole!</p>");
			res.write(pageFoot);
			return res.end();
		} else {
			let folkWisdom = data.split(";");
			let folkWisdomOutput = "\n\t<ol>";
			for (let i = 0; i < folkWisdom.length; i ++){
				folkWisdomOutput += "\n\t\t<li>" + folkWisdom[i] + "</li>";
			}
			folkWisdomOutput += "\n\t</ol>";
			res.write(pageHead);
			res.write(pageBody);
			res.write("\n\t<p>Tأ¤na on " + dateEt.weekDay() + " " + dateEt.fullDate() + ".</p>");
			res.write("\n\t<h2>Valik Eesti vanasõnu</h2>")
			res.write(folkWisdomOutput);
			res.write(pageFoot);
			return res.end();
		}
	});
}).listen(5113);