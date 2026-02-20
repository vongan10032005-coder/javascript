var http=require('http');
var fs=require('fs');

var FileLogger=function(){
    this.filename='logfile.txt';
}
FileLogger.prototype.getTimeStamp=function(){
    var d=new Date();
    return d.getMonth()+1+'.'+d.getDate()+'.'+d.getFullYear()+' '+d.getHours()+':'+d.getMinutes()+':'+d.getSeconds()+'.'+d.getMilliseconds();
}
FileLogger.prototype.log=function(msg){
    var data=this.getTimeStamp()+'-->'+msg+'\n';
    fs.appendFile(this.filename,data,function(err){
        if(err) throw err;
        console.log('Log data was persisted in '+this.filename);
    }.bind(this));
}
var logger=new FileLogger();

http.createServer(function(req,res){
    res.writeHead(200,{'Content-Type': 'text/plain'});
    res.end("hello world\n");
    var logMsg='Request received '+res.url;
    console.log(logMsg);
    logger.log(logMsg);
}).listen(8080);
console.log('Server đang chạy tại http://localhost:8080/');