const http = require("http");
const fs = require("fs");
//laeme mooduli päringu parsimiseks
const url = require("url");
//failitee haldamiseks mooduli
const path = require("path");
const dateEt = require("./Src/dateTimeET");
const textRef = "txt/vanasonad.txt";
const pageHead = '<!DOCTYPE html><html lang="et"><head><meta charset="uft-8"><title>Veebiproge</title></head><body>'
const pageBanner = '<img src="vp_banner_2025_TA.jpg" alt="kursuse bänner">';
const pageBody = '<h1>minu veeb</h1><p>Siin on <a href="https://www.tlu.ee">Tallinna Ülikooli kodilehekülg</a> muide</p><p>See on mu uus veebilehekülg!!!</p><p>Olen Marko ja elan Kiilis</p>';
const pageLink = '\n\t<p>Vaata <a href="/vanasonad">vanasõnasid</a>.</p>';
const pageFoot = '</body></html>';

http.createServer(function(req, res){
	//parsin URL-i
	console.log("Päring: " + req.url);
	let currentUrl = url.parse(req.url, true)
	console.log("Pärsituna: " + currentUrl.pathname);
	
	if(currentUrl.pathname === "/"){
		res.writeHead(200, {"Content-type": "text/html"});
		res.write(pageHead);
		res.write(pageBanner);
		res.write(pageBody);
		res.write("\n\t<p>Täna on " + dateEt.weekDay() + " " + dateEt.fullDate() + ".</p><p>Kahjuks tänaseks ühtki vanasõna välja pakkuda pole!</p>");
		res.write(pageFoot);
		return res.end();
	}	
	
	else if(currentUrl.pathname === "/vanasonad"){
		res.writeHead(200, {"Content-type": "text/html"});
		fs.readFile(textRef, "utf8", (err, data)=>{
			if(err){
				res.write(pageHead);
				res.write(pageBanner);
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
				res.write(pageBanner);
				res.write(pageBody);
				res.write("\n\t<p>Tأ¤na on " + dateEt.weekDay() + " " + dateEt.fullDate() + ".</p>");
				res.write("\n\t<h2>Valik Eesti vanasõnu</h2>")
				res.write(folkWisdomOutput);
				res.write(pageFoot);
				return res.end();
				}	
	});
	}
	
	else if(currentUrl.pathname === "/vp_banner_2025_TA.jpg") {
		//liidame muidu kättesaamatu piltide kausta veebi failiteega
		let bannerPath = path.join(__dirname, "images");
		fs.readFile(bannerPath + currentUrl.pathname, (err, data)=>{
			if(err) {
				throw(err);
				
			} else {
				res.writeHead(200, {"Content-type": "image/jpeg"})
				res.end(data);
			}	
		})	
	}

	else {
		res.end("Viga 404, ei leia sellist lehte!");
	}	
}).listen(5113);