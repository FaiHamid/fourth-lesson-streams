import path from 'path';
import fs from 'fs';
import zlib from 'zlib';

export const downloadFile = (req, res) => {
    const userInput = new URLSearchParams(req.url.split('?')[1])?.get('filename');
    if(userInput) {
        const safeName = path.basename(userInput);
        const fileName = fs.existsSync(path.resolve(process.cwd(), 'public', 'uploads', safeName)) ? path.resolve(process.cwd(), 'public', 'uploads', safeName) : path.resolve(process.cwd(), 'public', 'sample-2mb.txt');
        const stream = fs.createReadStream(fileName);
        res.setHeader('Content-Disposition', `attachment; filename="${path.basename(fileName)}"`);
        stream.pipe(res);
        stream.on('finish', () => {
            stream.close();
            es.redirect('/');
        });
        stream.on('error', () => {
            stream.close();
            console.log('Can not download file')
        });
    }
}

export const downloadCompressedFile = (req, res) => {
  const userInput = new URLSearchParams(req.url.split('?')[1])?.get('filename');
  
  if (userInput) {
    const safeName = path.basename(userInput);
    const fileName = fs.existsSync(path.resolve(process.cwd(), 'public', 'uploads', safeName)) 
      ? path.resolve(process.cwd(), 'public', 'uploads', safeName) 
      : path.resolve(process.cwd(), 'public', 'sample-2mb.txt');

    const stream = fs.createReadStream(fileName);
    res.setHeader('Content-Disposition', `attachment; filename="${path.basename(fileName)}.gz"`);
    res.setHeader('Content-Encoding', 'gzip'); 

    const gzip = zlib.createGzip();

    stream.pipe(gzip).pipe(res);

    stream.on('error', (err) => {
      console.error('Read error:', err);
      if (!res.headersSent) res.status(500).send('Error reading file');
    });

    gzip.on('error', (err) => {
      console.error('Compression error:', err);
      if (!res.headersSent) res.status(500).send('Compression failed');
    });
  }
};
