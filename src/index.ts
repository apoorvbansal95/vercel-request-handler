import express from "express";
import { fileURLToPath } from "url";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { S3 } = require("aws-sdk");

const s3 = new S3({
    accessKeyId: "626163fd29e53681952aea9cafb007b3",
    secretAccessKey: "11cc67ad488e8855b0485f17c944a11481cef3bbdfc3e1e71ba91c901c7e1372",
    endpoint: "https://b38b588577e718ca577b72882ac1f6a0.r2.cloudflarestorage.com"
})

const app=express();
app.use(express.json());

app.get("/*" , async(req, res)=>{
    const host= req.hostname
    const id=host.split(".")[0];
    const filePath= req.path;

    const contents= await s3.getOject({
        Bucket:"vercel", 
        Key:`dist/${id}//${filePath}`
    }).promise();
    const type=filePath.endsWith("html")?"text/html": filePath.endsWith("css")?
    "text/css": "application/javascript"
    res.set("Content-Type", type);
    res.send(contents.Body);
})

app.listen(3001, ()=>{
    console.log("server running on port 3001")
})