const path = require('path')
const multer = require('multer')

var storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/subject')
    },
    filename: (req, file, cb) => {
        const fileExtension = file.originalname.split('.').pop();
        let ext = `SUB-${req.user.administrationId}`+`${req.body.code}.${fileExtension}`
        cb(null,ext)
    }
})

var upload = multer({
    storage,
    fileFilter: (req, file, callback) => {
        if (file.mimetype == "image/png" || file.mimetype == "image/jpg" || file.mimetype == "image/jpeg") {
            callback(null, true)
        } else {
            console.log("only jpg & png file suppoted!")
            callback(null, false)
        }
    }
})
module.exports = upload