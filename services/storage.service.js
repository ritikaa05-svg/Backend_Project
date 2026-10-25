const ImageKit = require('@imagekit/nodejs');

let imagekit;

function getImageKitClient() {
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();

    if (!privateKey) {
        throw new Error('IMAGEKIT_PRIVATE_KEY is missing. Add your ImageKit private key to .env and restart the server.');
    }

    if (!privateKey.startsWith('private_')) {
        throw new Error('IMAGEKIT_PRIVATE_KEY does not look like an ImageKit private key. Use the private key from your ImageKit dashboard.');
    }

    if (!imagekit) {
        imagekit = new ImageKit({ privateKey });
    }

    return imagekit;
}

async function uploadFile(buffer, fileName) {
    const result = await getImageKitClient().files.upload({
        file: buffer.toString('base64'),
        fileName,
    });

    return result;
}

module.exports = {
    uploadFile,
};
