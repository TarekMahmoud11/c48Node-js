
const path = require("path");

// 1
function logFileAndDir() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}

// 2
function getFileName(filePath) {
  return path.basename(filePath);
}

// 3
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}

// 4
function getExtension(filePath) {
  return path.extname(filePath);
}

// 5
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}

// 6
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

// 7
function joinSegments(...segments) {
  return path.join(...segments);
}

// 8
function resolvePath(relPath) {
  return path.resolve(relPath);
}

// 9
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}


 
const fs = require("fs");

// 10 (async delete)
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) console.log("Error:", err.message);
    else console.log(`${filePath} is deleted.`);
  });
}

// 11 (sync create folder)
function createFolder(folderName) {
  fs.mkdirSync(folderName, { recursive: true });
  console.log("Success");
}

// 14 (sync read)
function readFileSyncTask(filePath) {
  const data = fs.readFileSync(filePath, "utf-8");
  console.log("the file content =>", data);
}

// 15 (async write)
function writeAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) console.log(err);
    else console.log("File written successfully");
  });
}

// 16 (check exists)
function checkExists(filePath) {
  return fs.existsSync(filePath);
}



const EventEmitter = require("events");
const emitter = new EventEmitter();

// 12
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

// 13
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});



const os = require("os");

function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

const zlib = require("zlib");
const { pipeline } = require("stream");

// 18
function readChunks(filePath) {
  const stream = fs.createReadStream(filePath, "utf-8");
  stream.on("data", (chunk) => {
    console.log("Chunk:", chunk);
  });
}

// 19
function copyFile(src, dest) {
  const readStream = fs.createReadStream(src);
  const writeStream = fs.createWriteStream(dest);

  readStream.pipe(writeStream);

  writeStream.on("finish", () => {
    console.log("File copied using streams");
  });
}

// 20
function compressFile(src, dest) {
  const gzip = zlib.createGzip();

  pipeline(
    fs.createReadStream(src),
    gzip,
    fs.createWriteStream(dest),
    (err) => {
      if (err) console.log("Error:", err);
      else console.log("File compressed");
    }
  );
}



 logFileAndDir();
 console.log(getFileName("/user/files/report.pdf"));
 console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
 console.log(getExtension("/docs/readme.md"));
 console.log(parsePath("/home/app/main.js"));
 console.log(isAbsolutePath("/home/user/file.txt"));
 console.log(joinSegments("src", "components", "App.js"));
 console.log(resolvePath("./index.js"));
 console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
 createFolder("testFolder");
 writeAsync("./async.txt", "Async save");
 readFileSyncTask("./async.txt");
 console.log(checkExists("./async.txt"));

 emitter.emit("start");
 emitter.emit("login", "Ahmed");

  
