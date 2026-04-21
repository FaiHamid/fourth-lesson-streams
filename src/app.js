import express from 'express';
import {uploadFile} from './controllers/file-upload.controller.js'
import {downloadFile, downloadCompressedFile} from './controllers/file-download.controller.js'

const PORT =  process.env.PORT || 8000;

const app = express();


app.use(express.static('public'));

app.post('/upload', uploadFile)

app.get('/download', downloadFile)

app.get('/download-compression', downloadCompressedFile)


app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
