import path from 'path';
import fs from 'fs';


const createFolderIfMissing = () => {
    const pathToFolder = path.resolve('public', 'uploads');

    if(fs.existsSync(pathToFolder)) {
        return;
    }
    fs.mkdirSync(pathToFolder);
}

export const uploadFile = (req, res) => {
    createFolderIfMissing();
    const fileName = req.headers.filename;
    const filePath = path.resolve(process.cwd(), 'public', 'uploads', fileName);
    const writeStream = fs.createWriteStream(filePath);
    req.pipe(writeStream);
    writeStream.on('finish', () => {
         res.redirect('/');
     });
     writeStream.on('error', (err) => {
        res.status(500).send('Streaming error: ' + err.message);
    });
}