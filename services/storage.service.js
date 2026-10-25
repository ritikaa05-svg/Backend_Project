const ImageKit = require('@imagekit/nodejs');
const imagekit = new ImageKit({

    privateKey: "private_3zO5HmVye3KXpdJLGn24UBk1/KU="
})

async function uploadFile(buffer) {

    console.log(buffer);

    const result = await imagekit.files.upload({
        file: buffer.toString('base64'),
        fileName: 'image.jpg',
    })
    return result;
}
module.exports = {
    uploadFile
}
