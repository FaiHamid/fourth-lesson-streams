
import express from 'express';
import dotenv from 'dotenv';
import fs, { read, write } from 'node:fs';
import zlib from 'zlib';

dotenv.config();

const PORT = process.env.PORT || 8000;

const app = express();


app.use(express.static('public'));

app.post('/upload', async (req, res) => {

    const fileName = req.headers['filename'];
    console.log(fileName);

    const path = `./public/uploads/${fileName}`;

    const writeStream = fs.createWriteStream(path);
    
    req.pipe(writeStream);

    writeStream.on('finish', () => {
        res.status(200).redirect('/');
    });

    writeStream.on('error', () => {
        res.status(500);
    });
})

app.get('/download', (req, res) => {

    const { filename } = req.query;
    const filePath = `./public/uploads/${filename}.txt`;

    if (!fs.existsSync(filePath)) {
        console.log("File not found:", filePath);
        return res.status(404).redirect('/'); 
    }

    const readableStream = fs.createReadStream(filePath);

    res.setHeader('Content-Disposition', `attachment; filename="${filename}.txt"`);
    res.setHeader('Content-Type', 'text/plain');

    readableStream.pipe(res);

    readableStream.on('error', (err) => {
        console.error("Stream error:", err);
        if (!res.headersSent) {
            res.status(500).send("Internal Server Error");
        }
    });
});

app.get('/download-compression', (req, res) => {

    const { filename } = req.query;
    const filePath = `./public/uploads/${filename}.txt`;

    if (!fs.existsSync(filePath)) {
        console.log("File not found:", filePath);
        return res.status(404).redirect('/'); 
    }

    const readableStream = fs.createReadStream(filePath);
    const gzlibStream = zlib.createGzip();

    res.removeHeader('Content-Encoding');
    res.setHeader('Content-Type', 'application/gzip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}.txt.gz"`);

   readableStream.pipe(gzlibStream).pipe(res);

    readableStream.on('error', (err) => {
        console.error("Stream error:", err);
        if (!res.headersSent) {
            res.status(500).send("Internal Server Error");
        }
    });
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
