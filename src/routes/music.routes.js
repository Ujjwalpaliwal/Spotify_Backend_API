const express = require("express");
const multer = require("multer");
const upload = multer({
    storage:multer.memoryStorage()
});

const router = express.Router();

const { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById } = require("../controllers/music.controller");
const { authArtist, authUser } = require ("../middleware/auth.middleware");


router.post("/upload",authArtist ,upload.single("music"), createMusic);
router.post("/album",authArtist, createAlbum);
router.get("/",authUser, getAllMusics);
router.get("/album",authUser, getAllAlbums);
router.get("/album/:albumId",authUser, getAlbumById);

module.exports = router;